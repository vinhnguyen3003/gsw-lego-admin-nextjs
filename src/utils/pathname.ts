/*
 * Normalize pathname: remove query string, hash, and trailing slash (except when it's just '/')
 * @param path The path to normalize
 * @returns Clean pathname, starting with '/'
 */
export const cleanPath = (
  path: string,
  options?: { stripLeadingSlash?: boolean },
): string => {
  if (!path) return options?.stripLeadingSlash ? "" : "/";
  // Remove query string and hash
  let [pathname] = path.split(/[?#]/);
  // Remove trailing slash, except when it's just '/'
  if (pathname.length > 1 && pathname.endsWith("/")) {
    pathname = pathname.slice(0, -1);
  }
  // Option: remove leading slash
  if (options?.stripLeadingSlash && pathname.startsWith("/")) {
    return pathname.slice(1);
  }

  return pathname;
};
