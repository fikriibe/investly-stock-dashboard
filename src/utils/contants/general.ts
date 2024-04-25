import { StockType } from "@infra/services/stock/type";

export const CUSTOMER_SUPPORT_WHATSAPP = "6285894078861";

export const ARRAY_FILTER: StockType.ChartPrice.Request["timeframe"][] = [
  "1D",
  "1W",
  "1M",
  "3M",
  "YTD",
  "1Y",
  "3Y",
  "5Y",
];

export const modalThemes = {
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
