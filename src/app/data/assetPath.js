// Next Link and the router apply basePath themselves. Public files do not.
export function assetPath(path) {
  return (process.env.NEXT_PUBLIC_BASE_PATH || "") + path;
}
