import { drawCroppedImage } from '../image/crop';
import { ensureFontsLoaded, displayFont, monoFont, drawTrackedText } from './fonts';
import type { ImageAdjust } from '../../types';

const W = 1080;
const H = 1080;

const CREAM = '#F5F0E3';
const GREEN_DARK = '#003F35';
const YELLOW = '#FFD400';
const PINK = '#FF2F6D';

export async function generatePfp(image: HTMLImageElement, adjust?: ImageAdjust): Promise<string> {
  await ensureFontsLoaded();

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;

  // === FULL BACKGROUND — dark green ===
  ctx.fillStyle = GREEN_DARK;
  ctx.fillRect(0, 0, W, H);

  // === PHOTO: fills most of canvas ===
  const photoY = 108;
  const photoH = H - 108 - 188;
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, photoY, W, photoH);
  ctx.clip();
  drawCroppedImage(ctx, image, 0, photoY, W, photoH, adjust);
  ctx.restore();

  // Gradient over bottom of photo → smooth into footer
  const gStart = photoY + photoH * 0.42;
  const grad = ctx.createLinearGradient(0, gStart, 0, photoY + photoH);
  grad.addColorStop(0, 'rgba(0,63,53,0)');
  grad.addColorStop(0.7, 'rgba(0,63,53,0.82)');
  grad.addColorStop(1, 'rgba(0,63,53,0.98)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, gStart, W, photoH - (gStart - photoY));

  // === HEADER BAR (0–108) ===
  ctx.fillStyle = GREEN_DARK;
  ctx.fillRect(0, 0, W, 108);

  // Yellow top stripe
  ctx.fillStyle = YELLOW;
  ctx.fillRect(0, 0, W, 5);

  // "BUILDER" mono label left
  ctx.font = monoFont(18, 600);
  ctx.fillStyle = YELLOW;
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  drawTrackedText(ctx, 'BUILDER', 44, 58, 3);

  // "HH GOA" + "'26" right
  ctx.font = `900 46px "Inter", sans-serif`;
  ctx.fillStyle = CREAM;
  ctx.textAlign = 'right';

  const apostrophe = "'26";
  const apostropheW = ctx.measureText(apostrophe).width + 8;
  const hhgoaText = 'HH GOA';

  // Draw HH GOA first (right-justified before '26)
  ctx.fillStyle = CREAM;
  ctx.fillText(hhgoaText, W - 44 - apostropheW, 58);

  // '26 in pink
  ctx.fillStyle = PINK;
  ctx.fillText(apostrophe, W - 44, 58);
  ctx.textAlign = 'left';

  // Pink dot accent top-right corner
  ctx.fillStyle = PINK;
  ctx.beginPath();
  ctx.arc(W - 14, 5, 9, 0, Math.PI * 2);
  ctx.fill();

  // Thin separator line
  ctx.fillStyle = YELLOW;
  ctx.globalAlpha = 0.25;
  ctx.fillRect(0, 108, W, 1);
  ctx.globalAlpha = 1;

  // === PHOTO-AREA OVERLAY TEXT (bottom of photo zone) ===
  // "BUILD · SHIP · LAUNCH" rotated vertically on left edge
  ctx.save();
  ctx.translate(22, H / 2 + 80);
  ctx.rotate(-Math.PI / 2);
  ctx.font = monoFont(11, 500);
  ctx.fillStyle = CREAM;
  ctx.globalAlpha = 0.35;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('BUILD · SHIP · LAUNCH · 247 BUILDERS', 0, 0);
  ctx.restore();
  ctx.globalAlpha = 1;

  // === FOOTER BLOCK ===
  const footerY = photoY + photoH;

  ctx.fillStyle = GREEN_DARK;
  ctx.fillRect(0, footerY, W, H - footerY);

  // Yellow left accent bar in footer
  ctx.fillStyle = YELLOW;
  ctx.fillRect(0, footerY, 5, H - footerY);

  // "HACKER HOUSE" — display serif, large
  ctx.font = displayFont(48, 700);
  ctx.fillStyle = CREAM;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('HACKER HOUSE', 44, footerY + 72);

  // "Goa" italic yellow
  ctx.font = `italic 900 40px "Playfair Display", Georgia, serif`;
  ctx.fillStyle = YELLOW;
  ctx.fillText('Goa.', 44, footerY + 126);

  // Right side metadata
  ctx.textAlign = 'right';

  ctx.font = monoFont(13, 400);
  ctx.fillStyle = CREAM;
  ctx.globalAlpha = 0.65;
  ctx.fillText('GOA, INDIA', W - 44, footerY + 48);

  ctx.font = monoFont(16, 600);
  ctx.fillStyle = YELLOW;
  ctx.globalAlpha = 1;
  ctx.fillText('28–31 OCT 2026', W - 44, footerY + 80);

  ctx.font = monoFont(12, 400);
  ctx.fillStyle = CREAM;
  ctx.globalAlpha = 0.4;
  ctx.fillText('15.2993° N · 74.1240° E', W - 44, footerY + 108);

  ctx.font = monoFont(14, 600);
  ctx.fillStyle = PINK;
  ctx.globalAlpha = 0.95;
  ctx.fillText('#FrameInGoa', W - 44, footerY + 150);

  ctx.globalAlpha = 1;

  // Bottom accent bars
  ctx.fillStyle = PINK;
  ctx.fillRect(0, H - 5, 60, 5);
  ctx.fillStyle = YELLOW;
  ctx.fillRect(W - 60, H - 5, 60, 5);

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) { reject(new Error('Canvas export failed')); return; }
        resolve(URL.createObjectURL(blob));
      },
      'image/png'
    );
  });
}
