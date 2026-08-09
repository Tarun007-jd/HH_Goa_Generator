export async function loadImageFile(file: File): Promise<{ url: string }> {
  const url = URL.createObjectURL(file);
  return { url };
}

export function revokeUrl(url: string) {
  URL.revokeObjectURL(url);
}
