export function getStorageUrl(path: string | null): string | null {
  if (!path) return null;
  if (
    path.startsWith("http://") ||
    path.startsWith("https://") ||
    path.startsWith("/")
  ) {
    return path;
  }
  return path;
}

export function getProjectImageUrl(imageUrl: string | null): string | null {
  return getStorageUrl(imageUrl);
}

export function getStorageFileUrl(
  path: string | null | undefined,
  fallback: string | null = null
): string | null {
  if (!path) return fallback;
  return getStorageUrl(path) ?? fallback;
}
