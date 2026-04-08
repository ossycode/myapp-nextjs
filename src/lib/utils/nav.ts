export const normalizePath = (value: string) =>
  value.split(/[?#]/)[0].replace(/\/+$/, "");

type ActiveMatcher = (pathname: string) => boolean;

export const makeIndexMatcher = (
  base: string,
  excluded: string[] = [],
): ActiveMatcher => {
  return (pathname: string) => {
    const current = normalizePath(pathname);
    const normalizedBase = normalizePath(base);

    if (current === normalizedBase) return true;
    if (!current.startsWith(normalizedBase + "/")) return false;

    for (const item of excluded) {
      const excludedPath = normalizePath(item);
      if (current === excludedPath || current.startsWith(excludedPath + "/")) {
        return false;
      }
    }

    return true;
  };
};
