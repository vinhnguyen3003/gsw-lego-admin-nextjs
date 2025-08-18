// eslint-disable-next-line no-unused-vars
export const debounce = <T extends (...args: unknown[]) => unknown>(
  func: T,
  delay: number,
  // eslint-disable-next-line no-unused-vars
): ((...args: Parameters<T>) => void) => {
  let timeoutId: NodeJS.Timeout;

  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
};
