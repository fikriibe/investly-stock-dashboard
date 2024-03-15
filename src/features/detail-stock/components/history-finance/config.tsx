import {
  FinancialAssetTableRowTemplate as FinancialAssetTableRowTemplateContent,
  rowBalance,
  rowIncomeStatement,
} from "@features/detail-stock/sections/financial/config";
import { StockType } from "@infra/services/stock/type";

type Data = StockType.FinancialV2.Item;
interface RowBase {
  period?: string;
  formatter?: (val: number) => string;
}

interface FinancialAssetTableRowTemplate extends RowBase {
  selector: (item: Data) => number | string | undefined;
}

export interface FinancialAssetTableRow extends RowBase {
  id: string;
  data: Record<string, number | string | undefined>;
}

const lastYearShow = new Date().getFullYear();
const dummyYear = Array(4)
  .fill("")
  .map<Data>((_, i) => ({ year: lastYearShow - i } as Data));

function getRow(
  row: FinancialAssetTableRowTemplate[],
  data: Data[]
): FinancialAssetTableRow[] {
  return row.map(({ selector, ...item }, index) => {
    return {
      ...item,
      id: index + "",
      data: Object.values(data).reduce(
        (acc, item) => ({ ...acc, [item.date]: selector(item) }),
        {}
      ),
    };
  });
}

function formatRow(
  rowF: FinancialAssetTableRowTemplateContent[]
): FinancialAssetTableRowTemplate[] {
  function defaultSelector() {
    return "-";
  }
  return rowF
    .filter((item) => !item.textIndent)
    .map(({ selector, period, formatter }) => ({
      period,
      formatter,
      selector: selector || defaultSelector,
    }));
}

function getAllRow(data: Data[]): Record<string, FinancialAssetTableRow[]> {
  return {
    income: getRow(formatRow(rowIncomeStatement), data),
    balance: getRow(formatRow(rowBalance), data),
  };
}

export { dummyYear, getAllRow };
