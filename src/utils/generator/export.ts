import type { Format } from '../../types';

export function downloadImage(url: string, format: Format) {
  const filename = format === 'pfp' ? 'hhgoa26-pfp.png' : 'hhgoa26-builder-pass.png';
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

export function shareToX(url: string, format: Format) {
  // Download the image first, then open X composer
  downloadImage(url, format);
  const text = encodeURIComponent(
    format === 'pfp'
      ? "Building in Goa. ⚡\nHH Goa '26 — Oct 28–31\n#FrameInGoa"
      : "I'm building at HH Goa '26 ⚡\nGoa, India · Oct 28–31 2026\n#FrameInGoa"
  );
  setTimeout(() => {
    window.open(`https://twitter.com/intent/tweet?text=${text}`, '_blank', 'noopener,noreferrer');
  }, 350);
}
