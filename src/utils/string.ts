export const padZero = (value: number | string): string => {
  const str = String(value);
  return str.length < 2 ? `0${str}` : str;
};

export const formatMoney = (n: number, currency = "USD") => {
  if (currency === "VND") {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(n);
  }
  return new Intl.NumberFormat(undefined, {
    style: "currency",
    currency,
  }).format(n);
};
