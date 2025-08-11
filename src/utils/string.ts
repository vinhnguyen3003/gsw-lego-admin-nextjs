export const padZero = (value: number | string): string => {
  const str = String(value);
  return str.length < 2 ? `0${str}` : str;
};
