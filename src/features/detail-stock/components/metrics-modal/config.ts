import { useCallback, useEffect, useRef, useState } from "react";
import { Column } from "../compare-table";
import { includes, isEqual } from "lodash";

export type Table<T> = {
  title: string;
  column: Column<T>[];
};

export type Metrics = {
  label: string;
  description: string;
  type: "number" | "percentage";
};

export type ListMetrics = {
  title: string;
  metrics: Metrics[];
};

export const themes = {
  root: {
    base: "fixed top-0 right-0 left-0 z-50 h-modal h-screen overflow-y-auto overflow-x-hidden md:inset-0 md:h-full",
    show: {
      on: "flex bg-gray-900 bg-opacity-50 dark:bg-opacity-80",
      off: "hidden",
    },
    sizes: {
      sm: "max-w-sm",
      md: "max-w-md",
      lg: "max-w-lg",
      xl: "max-w-xl",
      "2xl": "max-w-2xl",
      "3xl": "max-w-3xl",
      "4xl": "max-w-4xl",
      "5xl": "max-w-5xl",
      "6xl": "max-w-6xl",
      "7xl": "max-w-7xl",
    },
    positions: {
      "top-left": "items-start justify-start",
      "top-center": "items-start justify-center",
      "top-right": "items-start justify-end",
      "center-left": "items-center justify-start",
      center: "items-center justify-center",
      "center-right": "items-center justify-end",
      "bottom-right": "items-end justify-end",
      "bottom-center": "items-end justify-center",
      "bottom-left": "items-end justify-start",
    },
  },
  content: {
    base: "relative h-full w-full md:h-auto",
    inner:
      "relative rounded-lg bg-white shadow dark:bg-neutral-700 flex flex-col max-h-[90vh] bg-neutral-700",
  },
  body: {
    base: "py-6 flex-1 overflow-auto",
    popup: "pt-0",
  },
};

const DummyMetrics: ListMetrics[] = [
  {
    title: "Popular",
    metrics: [
      {
        label: "Price",
        description: "Return number formatted as % %. Default periode id D",
        type: "percentage",
      },
      {
        label: "1 Year Price Total Return",
        description: "Return number formatted as % %. Default periode id D",
        type: "percentage",
      },
      {
        label: "6 Month Price Total Return",
        description: "Return number formatted as % %. Default periode id D",
        type: "percentage",
      },
      {
        label: "Altman Z-Score",
        description: "Return number formatted as d d. Default periode id LTM",
        type: "percentage",
      },
      {
        label: "Basic EPS Growth",
        description: "Return number formatted as % %. Default periode id LTM",
        type: "percentage",
      },
      {
        label: "Capital Expenditures Margin",
        description: "Return number formatted as % %. Default periode id LTM",
        type: "percentage",
      },
    ],
  },
  {
    title: "Valuation",
    metrics: [
      {
        label: "Cash Return On Invested Capital (CROIC)",
        description: "Return number formatted as % %. Default periode id LTM",
        type: "percentage",
      },
      {
        label: "Current Ratio",
        description: "Return number formatted as x x. Default periode id LTM",
        type: "percentage",
      },
      {
        label: "Days To Next Earnings",
        description: "Return number formatted as d.",
        type: "percentage",
      },
      {
        label: "Debt / Common Equity",
        description: "Return number formatted as % %. Default periode id Q",
        type: "percentage",
      },
      {
        label: "Dividend CAGR 5Y",
        description: "Return number formatted as % %.",
        type: "percentage",
      },
      {
        label: "Dividend Growth",
        description: "Return number formatted as % %. Default periode id LTM",
        type: "percentage",
      },
    ],
  },
];

//#region HOOKS
export function useCustomMetrics(views: Table<any>) {
  const [selected, setSelected] = useState<Column<any>[]>([]);
  const initial = useRef<any[]>();
  const isButtonDisabled = isEqual(selected, initial.current);

  const onClickMetric = useCallback(
    (metric: Column<any>) => {
      setSelected((prev) => {
        if (!includes(selected, metric)) {
          return prev;
        }
        return prev.filter((item) => item?.label !== metric?.label);
      });
    },
    [selected]
  );

  const onClickMetricBox = useCallback(
    (metric: Column<any>) => {
      setSelected((prev) => {
        const isExist = !!selected.filter((item) => item.label === metric.label)
          .length;
        if (isExist) {
          return prev.filter((item) => item?.label !== metric?.label);
        }
        return [...prev, metric];
      });
    },
    [selected]
  );

  const onSaveMetric = useCallback(() => {
    //TODO: SAVE METRIC VIEW API HERE
  }, []);

  const resetState = useCallback(() => {
    if (views?.column) {
      setSelected(views?.column);
      initial.current = views?.column;
    }
  }, [views?.column]);

  //TODO: LATER CHANGE INTO GET DATA FROM BE
  const listMetrics = DummyMetrics;

  useEffect(() => {
    resetState();
  }, [resetState]);

  return {
    isButtonDisabled,
    selected,
    resetState,
    listMetrics,
    onClickMetric,
    onClickMetricBox,
    onSaveMetric,
  };
}
//#endregion
