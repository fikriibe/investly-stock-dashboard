import { StockType } from "@infra/services/stock/type";
import { formatNumber } from "@utils/string";

export function generateCategoriesHealth(
  data: Omit<StockType.ChartSummary.Item, "code">
) {
  return Object.keys(data ?? {}).map((item) => {
    const strFirstIndex = item.split("_")?.[0];
    const str = strFirstIndex.charAt(0)?.toUpperCase() + strFirstIndex.slice(1);
    return str;
  });
}

export function generateValueHealth(
  data: Omit<StockType.ChartSummary.Item, "code">
) {
  return Object.values(data).map((item) => {
    if (typeof item === "object" && item?.score !== undefined) {
      return Number(formatNumber(item?.score));
    }
    return 0;
  });
}
