import colors from "@styles/colors";
import { ColorVariant, ColorWeight, TWColor } from "@type/general";

export const chartColor: string[] = [
  "#278EB0",
  "#FF6565",
  "#68D4EF",
  "#FFB74D",
  "#9575CD",
  "#FFF176",
  "#4DB6AC",
  "#AED581",
  "#4DD0E1",
  "#5D94EC",
];

export function getTwColor(color?: string) {
  if (!color) {
    return color;
  }
  if (color.includes("-")) {
    const colorName = color.split("-")[0] as ColorVariant;
    const colorWeight = parseInt(color.split("-")[1], 10) as ColorWeight;
    return colors[colorName][colorWeight];
  }

  return color;
}

export function getColorForValue(val?: number) {
  if (val) {
    return val < 0
      ? "text-error-300"
      : ("text-success-300" as `text-${TWColor}`);
  }
  return "text-neutral-100" as `text-${TWColor}`;
}
