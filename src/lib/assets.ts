export function getPublicAssetUrl(relativePath: string): string {
  const cleanPath = relativePath.replace(/^\/+/, '');
  const baseUrl = import.meta.env.BASE_URL || './';

  if (typeof window !== 'undefined') {
    try {
      const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
      const resolvedBase = new URL(normalizedBase, window.location.href);
      return new URL(cleanPath, resolvedBase).toString();
    } catch {
      return `${baseUrl.replace(/\/+$/, '')}/${cleanPath}`;
    }
  }

  return `${baseUrl.replace(/\/+$/, '')}/${cleanPath}`;
}
