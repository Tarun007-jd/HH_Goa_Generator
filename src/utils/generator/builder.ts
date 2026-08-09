import type { BuilderInfo, ImageAdjust } from '../../types';
import { drawCroppedImage } from '../image/crop';
import { ensureFontsLoaded, bodyFont, monoFont, drawTrackedText } from './fonts';
import { getBuilderTitle } from './builderTitles';

const W = 1080;
const H = 1350;

const CREAM = '#F5F0E3';
const GREEN = '#005C4B';
const GREEN_DARK = '#003F35';
const GREEN_DEEP = '#002B24';
const YELLOW = '#FFD400';
const PINK = '#FF2F6D';

function fitText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxSize: number,
  minSize = 24,
  weight = 900,
  family = '"Inter", sans-serif'
): number {
  let size = maxSize;
  ctx.font = `${weight} ${size}px ${family}`;
  while (ctx.measureText(text).width > maxWidth && size > minSize) {
    size -= 2;
    ctx.font = `${weight} ${size}px ${family}`;
  }
  return size;
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineH: number
): number {
  const words = text.split(' ');
  let line = '';
  let curY = y;
  for (const word of words) {
    const test = line ? line + ' ' + word : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, curY);
      line = word;
      curY += lineH;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, x, curY);
  return curY + lineH;
}

export async function generateBuilder(image: HTMLImageElement, info: BuilderInfo, adjust?: ImageAdjust): Promise<string> {
  await ensureFontsLoaded();

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;

  // Auto-generate title if not provided
  const builderTitle = info.builderTitle || getBuilderTitle(info.name);

  // ================================================================
  // BACKGROUND — cream
  // ================================================================
  ctx.fillStyle = CREAM;
  ctx.fillRect(0, 0, W, H);

  // ================================================================
  // HEADER (0 → 148px)
  // ================================================================
  const headerH = 148;
  ctx.fillStyle = GREEN_DARK;
  ctx.fillRect(0, 0, W, headerH);

  // Yellow top line
  ctx.fillStyle = YELLOW;
  ctx.fillRect(0, 0, W, 6);

  // Event Name
  ctx.font = `900 60px "Inter", sans-serif`;
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.fillStyle = CREAM;
  ctx.fillText(info.eventName, 44, headerH / 2 + 8);

  const eventNameW = ctx.measureText(info.eventName).width;
  ctx.fillStyle = PINK;
  ctx.fillText(` ${info.eventYear}`, 44 + eventNameW, headerH / 2 + 8);

  // Right label stack
  ctx.textAlign = 'right';
  ctx.font = monoFont(13, 600);
  ctx.fillStyle = YELLOW;
  drawTrackedText(ctx, info.headerLabel, W - 44, headerH / 2 - 6, 2);
  ctx.font = monoFont(11, 400);
  ctx.fillStyle = CREAM;
  ctx.globalAlpha = 0.45;
  drawTrackedText(ctx, info.headerSubLabel, W - 44, headerH / 2 + 16, 2);
  ctx.globalAlpha = 1;
  ctx.textAlign = 'left';

  // Pink corner right
  ctx.fillStyle = PINK;
  ctx.fillRect(W - 6, 6, 6, 64);

  // ================================================================
  // PHOTO SECTION (148 → 728px = 580px)
  // ================================================================
  const photoY = headerH;
  const photoH = 580;

  drawCroppedImage(ctx, image, 0, photoY, W, photoH, adjust);

  // Gradient: photo → cream
  const photoGrad = ctx.createLinearGradient(0, photoY + photoH * 0.52, 0, photoY + photoH);
  photoGrad.addColorStop(0, 'rgba(245,240,227,0)');
  photoGrad.addColorStop(1, 'rgba(245,240,227,1)');
  ctx.fillStyle = photoGrad;
  ctx.fillRect(0, photoY + photoH * 0.52, W, photoH * 0.48);

  // Yellow bottom photo bar
  ctx.fillStyle = YELLOW;
  ctx.fillRect(0, photoY + photoH - 4, W, 4);

  // ================================================================
  // IDENTITY SECTION (728 → 990px = 262px)
  // ================================================================
  const idY = photoY + photoH; // 728

  ctx.fillStyle = CREAM;
  ctx.fillRect(0, idY, W, 262);

  // Pink left accent bar
  ctx.fillStyle = PINK;
  ctx.fillRect(0, idY, 6, 262);

  // NAME — dominant, fits long names
  const nameY = idY + 70;
  const nameSize = fitText(ctx, info.name || 'Your Name', W - 96, 70, 30, 900);
  ctx.font = `900 ${nameSize}px "Inter", sans-serif`;
  ctx.fillStyle = GREEN_DARK;
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  ctx.fillText(info.name || 'Your Name', 44, nameY);

  // ROLE
  const roleY = nameY + 52;
  ctx.font = bodyFont(30, 500);
  ctx.fillStyle = GREEN;
  ctx.globalAlpha = 0.85;
  ctx.fillText(info.role || 'Builder', 44, roleY);
  ctx.globalAlpha = 1;

  // BUILDER TITLE — mono, pink label
  const titleY = roleY + 54;
  ctx.font = monoFont(16, 600);
  ctx.fillStyle = PINK;
  drawTrackedText(ctx, '// BUILDER TITLE', 44, titleY, 1.5);
  ctx.font = monoFont(28, 500);
  ctx.fillStyle = GREEN_DARK;
  ctx.globalAlpha = 0.9;
  ctx.fillText(builderTitle, 44, titleY + 32);
  ctx.globalAlpha = 1;

  // ================================================================
  // BUILDER DETAILS BLOCK (990 → 1210px = 220px) — green
  // ================================================================
  const detY = idY + 262; // 990

  ctx.fillStyle = GREEN;
  ctx.fillRect(0, detY, W, 220);

  // Yellow left accent
  ctx.fillStyle = YELLOW;
  ctx.fillRect(0, detY, 6, 220);

  // Two columns
  const col1 = 44;
  const col2 = W / 2 + 24;
  const colMaxW = W / 2 - 80;

  // Left: CURRENTLY BUILDING
  ctx.font = monoFont(14, 600);
  ctx.fillStyle = CREAM;
  ctx.globalAlpha = 0.5;
  ctx.textBaseline = 'top';
  drawTrackedText(ctx, 'CURRENTLY BUILDING', col1, detY + 32, 1.5);
  ctx.globalAlpha = 1;

  ctx.font = `700 36px "Inter", sans-serif`;
  ctx.fillStyle = CREAM;
  if (info.currentlyBuilding) {
    wrapText(ctx, info.currentlyBuilding, col1, detY + 68, colMaxW, 44);
  } else {
    ctx.globalAlpha = 0.3;
    ctx.fillText('—', col1, detY + 68);
    ctx.globalAlpha = 1;
  }

  // Vertical divider
  ctx.fillStyle = 'rgba(245,240,227,0.12)';
  ctx.fillRect(W / 2, detY + 20, 1, 180);

  // Right: STACK
  ctx.font = monoFont(14, 600);
  ctx.fillStyle = CREAM;
  ctx.globalAlpha = 0.5;
  drawTrackedText(ctx, 'STACK / ROLE', col2, detY + 32, 1.5);
  ctx.globalAlpha = 1;

  ctx.font = `700 32px "Inter", sans-serif`;
  ctx.fillStyle = CREAM;
  wrapText(ctx, info.role || 'Builder', col2, detY + 68, colMaxW, 40);

  // Bottom of details: BUILD · SHIP · LAUNCH
  ctx.font = monoFont(14, 600);
  ctx.fillStyle = CREAM;
  ctx.globalAlpha = 0.4;
  ctx.textBaseline = 'alphabetic';
  drawTrackedText(ctx, 'BUILD · SHIP · LAUNCH', col1, detY + 192, 2);

  // Builders count right
  ctx.font = monoFont(14, 700);
  ctx.fillStyle = YELLOW;
  ctx.globalAlpha = 0.85;
  ctx.textAlign = 'right';
  drawTrackedText(ctx, info.buildersCount, W - 44, detY + 192, 1.5);
  ctx.globalAlpha = 1;
  ctx.textAlign = 'left';

  // ================================================================
  // FOOTER (1210 → 1350px = 140px)
  // ================================================================
  const footY = detY + 220; // 1210

  ctx.fillStyle = GREEN_DEEP;
  ctx.fillRect(0, footY, W, H - footY);

  // Pink top line
  ctx.fillStyle = PINK;
  ctx.fillRect(0, footY, W, 3);

  const footMid = footY + (H - footY) / 2;

  // Left: event info
  ctx.font = `700 30px "Inter", sans-serif`;
  ctx.fillStyle = CREAM;
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.fillText(info.location, 44, footMid - 20);

  ctx.font = monoFont(18, 500);
  ctx.fillStyle = CREAM;
  ctx.globalAlpha = 0.6;
  ctx.fillText(info.dates, 44, footMid + 14);
  ctx.globalAlpha = 1;

  ctx.font = monoFont(14, 400);
  ctx.fillStyle = CREAM;
  ctx.globalAlpha = 0.35;
  ctx.fillText(info.coordinates, 44, footMid + 40);
  ctx.globalAlpha = 1;

  // Right: hashtag + website
  ctx.textAlign = 'right';
  ctx.font = monoFont(26, 700);
  ctx.fillStyle = PINK;
  ctx.fillText(info.hashtag, W - 44, footMid - 14);

  ctx.font = monoFont(16, 400);
  ctx.fillStyle = CREAM;
  ctx.globalAlpha = 0.4;
  ctx.fillText(info.website, W - 44, footMid + 22);
  ctx.globalAlpha = 1;

  // Yellow bottom bar
  ctx.fillStyle = YELLOW;
  ctx.fillRect(0, H - 5, W, 5);
  ctx.fillStyle = PINK;
  ctx.fillRect(0, H - 5, 44, 5);

  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';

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
