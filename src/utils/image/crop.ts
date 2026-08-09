import type { ImageAdjust } from '../../types';

export const defaultImageAdjust: ImageAdjust = { scale: 1, offsetX: 0, offsetY: 0 };

export function drawCroppedImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number,
  adjust: ImageAdjust = defaultImageAdjust
) {
  const imgRatio = img.width / img.height;
  const targetRatio = w / h;

  let baseW = img.width;
  let baseH = img.height;

  if (imgRatio > targetRatio) {
    baseW = img.height * targetRatio;
  } else {
    baseH = img.width / targetRatio;
  }

  const scale = Math.max(1, adjust.scale);
  const cropW = baseW / scale;
  const cropH = baseH / scale;

  const maxOffX = (img.width - cropW) / 2;
  const maxOffY = (img.height - cropH) / 2;

  const offsetX = maxOffX + adjust.offsetX * maxOffX * 2;
  const offsetY = maxOffY + adjust.offsetY * maxOffY * 2;

  ctx.drawImage(img, offsetX, offsetY, cropW, cropH, x, y, w, h);
}
