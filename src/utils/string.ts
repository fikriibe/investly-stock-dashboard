export function formatNumberShort(num: number, decimals = 2): string {
  const sizes = ["", "rb", "jt", "m", "t", "kuad", "kuin"];
  const k = 1000;
  const i = Math.floor(Math.log(num) / Math.log(k + k / 10));
  return `${formatNumber(Number((num / k ** i).toFixed(decimals)))}${
    sizes[i] ?? ""
  }`;
}

export function formatNumber(num: number = 0): string {
  if (!num) {
    return "0";
  }
  return String(num.toFixed(2)).replace(/(\d)(?=(\d{3})+(?!\d))/g, "$1,");
}

export function formatSymbolPercentage(num: number = 0): string {
  return String(num.toFixed(2) ?? "").replace(/(^\d)/, "+$1") + "%";
}

export function transformMetricName(metric: string): string {
  const words = metric.split("_");
  const capitalizedWords = words.map(
    (word) => word.charAt(0)?.toUpperCase() + word.slice(1)
  );
  const transformedMetric = capitalizedWords.join(" ");
  return transformedMetric;
}
