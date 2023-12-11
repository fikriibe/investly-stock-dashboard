export function formatNumberShort(num: number, decimals = 2): string {
  const sizes = ["", "rb", "jt", "m", "t"];
  const k = 1000;
  const i = Math.floor(Math.log(num) / Math.log(k));
  return `${parseFloat((num / k ** i).toFixed(decimals))}${sizes[i]}`;
}

export function formatNumber(num: number): string {
  if (!num) {
    return "0";
  }
  return String(num).replace(/(\d)(?=(\d{3})+(?!\d))/g, "$1,");
}

export function formatSymbolPercentage(num: number): string {
  return String(num).replace(/(^\d)/, "+$1") + "%";
}
