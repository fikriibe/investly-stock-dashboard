import React, { useCallback, useReducer } from "react";
import { StockType } from "@infra/services/stock/type";
import FinancialSelect from "../components/select";

type Periode = StockType.FinancialAsset.Request["period"];
type Currency = "IDR" | "USD";
type MonetaryUnit = "million" | "billion" | "thousands" | "ones";
type Selections<T> = {
  value: T;
  label: string;
};

type FilterState = {
  period: Periode;
  timeframe: StockType.FinancialAsset.TimeFrame;
  monetaryUnit: MonetaryUnit;
  currency: Currency;
};

type Action = {
  type:
    | "CHANGE_PERIOD"
    | "CHANGE_TIMEFRAME"
    | "CHANGE_MONETARY_UNIT"
    | "CHANGE_CURRENCY";
  payload: unknown;
};

//#region OptionsFilter
export const periodeOptions: Selections<Periode>[] = [
  {
    value: "annual",
    label: "Annuals",
  },
  {
    value: "quarter",
    label: "Quartal",
  },
];

export const timeFrameOptions: Selections<StockType.FinancialAsset.TimeFrame>[] =
  [
    {
      value: "1Y",
      label: "1 Years",
    },
    {
      value: "3Y",
      label: "3 Years",
    },
    {
      value: "5Y",
      label: "5 Years",
    },
    {
      value: "10Y",
      label: "10 Years",
    },
    {
      value: "ALL",
      label: "All",
    },
  ];

export const currencyOptions: Selections<Currency>[] = [
  { value: "IDR", label: "IDR" },
  { value: "USD", label: "USD" },
];

export const monetaryUnitOptions: Selections<MonetaryUnit>[] = [
  { value: "million", label: "Million" },
  { value: "billion", label: "Billion" },
  { value: "thousands", label: "Thousands" },
  { value: "ones", label: "Ones" },
];
//#endregion

//#region REDUCER
function reducer(state: FilterState, action: Action): FilterState {
  switch (action.type) {
    case "CHANGE_PERIOD":
      return {
        ...state,
        period: action.payload as Periode,
      };
    case "CHANGE_TIMEFRAME":
      return {
        ...state,
        timeframe: action.payload as StockType.FinancialAsset.TimeFrame,
      };
    case "CHANGE_MONETARY_UNIT":
      return {
        ...state,
        monetaryUnit: action.payload as MonetaryUnit,
      };
    case "CHANGE_CURRENCY":
      return {
        ...state,
        currency: action.payload as Currency,
      };
    default:
      return state;
  }
}

const INITIAL_STATE: FilterState = {
  period: "annual",
  timeframe: "3Y",
  monetaryUnit: "million",
  currency: "IDR",
};
//#endregion REDUCER

export default function useFinanceFilter() {
  const [state, dispatch] = useReducer<React.Reducer<FilterState, Action>>(
    reducer,
    INITIAL_STATE
  );

  const onChangePeriod = useCallback((period: Periode) => {
    dispatch({ type: "CHANGE_PERIOD", payload: period });
  }, []);

  const onChangeTimeframe = useCallback(
    (timeframe: StockType.FinancialAsset.TimeFrame) => {
      dispatch({ type: "CHANGE_TIMEFRAME", payload: timeframe });
    },
    []
  );

  const onChangeMonetaryUnit = useCallback((monetaryUnit: MonetaryUnit) => {
    dispatch({ type: "CHANGE_MONETARY_UNIT", payload: monetaryUnit });
  }, []);

  const onChangeCurrency = useCallback((currency: Currency) => {
    dispatch({ type: "CHANGE_CURRENCY", payload: currency });
  }, []);

  const withTab = useCallback(
    (table: React.ReactElement) => {
      return (
        <>
          <div
            className="flex gap-2 items-center px-4 border-b border-neutral-700 pb-4"
            key="filter-tab"
          >
            <FinancialSelect
              options={periodeOptions}
              value={state.period}
              onChange={onChangePeriod}
            />
            <FinancialSelect
              options={timeFrameOptions}
              value={state.timeframe}
              onChange={onChangeTimeframe}
            />
            <FinancialSelect
              options={currencyOptions}
              value={state.currency}
              onChange={onChangeCurrency}
            />
            <FinancialSelect
              options={monetaryUnitOptions}
              value={state.monetaryUnit}
              onChange={onChangeMonetaryUnit}
            />
          </div>
          {table}
        </>
      );
    },
    [
      onChangeCurrency,
      onChangeMonetaryUnit,
      onChangePeriod,
      onChangeTimeframe,
      state.currency,
      state.monetaryUnit,
      state.period,
      state.timeframe,
    ]
  );

  return { state, withTab };
}
