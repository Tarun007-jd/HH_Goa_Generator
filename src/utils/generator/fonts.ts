export async function ensureFontsLoaded() {
  await document.fonts.ready;
}

export function displayFont(size: number, weight = 900) {
  return `${weight} ${size}px "Inter", sans-serif`;
}

export function bodyFont(size: number, weight = 500) {
  return `${weight} ${size}px "Inter", sans-serif`;
}

export function monoFont(size: number, weight = 500) {
  return `${weight} ${size}px "JetBrains Mono", monospace`;
}

export function drawTrackedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  tracking: number
) {
  let currentX = x;
  const textAlign = ctx.textAlign;
  
  if (textAlign === 'right') {
    let totalWidth = 0;
    for (let i = 0; i < text.length; i++) {
      totalWidth += ctx.measureText(text[i]).width + tracking;
    }
    totalWidth -= tracking;
    currentX -= totalWidth;
    ctx.textAlign = 'left';
  } else if (textAlign === 'center') {
    let totalWidth = 0;
    for (let i = 0; i < text.length; i++) {
      totalWidth += ctx.measureText(text[i]).width + tracking;
    }
    totalWidth -= tracking;
    currentX -= totalWidth / 2;
    ctx.textAlign = 'left';
  }

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    ctx.fillText(char, currentX, y);
    currentX += ctx.measureText(char).width + tracking;
  }
  
  ctx.textAlign = textAlign;
}
