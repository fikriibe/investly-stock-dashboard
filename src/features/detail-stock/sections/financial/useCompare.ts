import { Reducer, useReducer } from "react";
import {
  FinancialAssetTableRow,
  TableName,
  chartFinancialFilterColor,
} from "./config";
import groupBy from "lodash/groupBy";
import { toast } from "react-toastify";

interface Store<T = { id: string; tableName: TableName; color: string }> {
  data: T[];
  idByTable: Record<TableName, T[] | undefined>;
  compareData: FinancialAssetTableRow[];
}

export type UseStockFinanceComparePayload =
  | { action: "ADD_BY_ID"; id: string; tableName: TableName }
  | { action: "REMOVE_BY_ID"; id: string }
  | { action: "RESET" };
//#endregion

const INITIALSTATE: Store = {
  data: [],
  idByTable: {
    balance: [],
    income: [],
    cashflow: [],
    ratio: [],
  },
  compareData: [],
};

export default function useStockFinanceCompare(
  rowTable: Record<TableName, FinancialAssetTableRow[]> | null
) {
  const MAX = 10;
  const [{ data, ...state }, dispatch] = useReducer<
    Reducer<Store, UseStockFinanceComparePayload>
  >(function reducer(state, payload) {
    function getColor(params: Store["data"]): string {
      const paramsColors = params.map((item) => item.color);
      for (let i = 0; i < chartFinancialFilterColor.length; i++) {
        if (!paramsColors.includes(chartFinancialFilterColor[i])) {
          return chartFinancialFilterColor[i];
        }
      }
      return chartFinancialFilterColor[chartFinancialFilterColor.length];
    }

    function generateState(params: Store["data"]): Store {
      return {
        data: params,
        idByTable: groupBy(
          params,
          ({ tableName }) => tableName
        ) as Store["idByTable"],
        compareData: params.map(
          ({ id, tableName, color }) =>
            ({
              ...rowTable?.[tableName].find((item) => item.id === id),
              color,
            } as FinancialAssetTableRow)
        ),
      };
    }

    let data = state.data;
    if (payload.action === "RESET") {
      return {
        data: [],
        idByTable: {
          balance: [],
          income: [],
          cashflow: [],
          ratio: [],
        },
        compareData: [],
      };
    }
    if (payload.id.includes("null-")) {
      return state;
    }
    if (payload.action === "REMOVE_BY_ID") {
      data = data.filter((item) => item.id !== payload.id);
      return generateState(data);
    }
    if (state.data.length > MAX) {
      toast.error("Max 10 Row");
      return state;
    }
    if (
      data.find(
        (item) => item.id === payload.id && item.tableName === payload.tableName
      )
    ) {
      toast.error("Data sudah tersedia");
      return state;
    }

    data.push({
      id: payload.id,
      tableName: payload.tableName,
      color: getColor(data),
    });
    return generateState(data);
  }, INITIALSTATE);

  return { onSelect: dispatch, ...state };
}
