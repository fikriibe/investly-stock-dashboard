//COLOR
export type ColorVariant =
  | "primary"
  | "secondary"
  | "error"
  | "warning"
  | "success"
  | "neutral";

export type ColorWeight = 700 | 600 | 500 | 400 | 300 | 200 | 100;

export type TWColor = `${ColorVariant}-${ColorWeight}`;

export type ColorType =
  | Record<ColorVariant, Record<ColorWeight, string>>
  | { [key: string]: string };

//TYPOGRAHPY
export type TextSize = "xxl" | "xl" | "lg" | "md" | "sm" | "xs" | "xxs";
export type TextVariant =
  | "heading-xxl"
  | "heading-xl"
  | "heading-lg"
  | "heading-md"
  | "heading-sm"
  | "heading-xs"
  | "heading-xxs"
  | "paragraph-lg"
  | "paragraph-md"
  | "paragraph-sm"
  | "paragraph-xs"
  | "paragraph-xxs"
  | "button-lg"
  | "button-md"
  | "button-sm"
  | "button-xs"
  | "caption-sm"
  | "caption-xs"
  | "label-lg"
  | "label-md"
  | "label-sm"
  | "label-xs"
  | "label-xxs"
  | "special-lg"
  | "special-md"
  | "special-sm"
  | "special-xs"
  | "special-xxs";

export type TimeSeriesDataPoint = [Date, number];
