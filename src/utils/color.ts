import colors from "@styles/colors";
import { ColorVariant, ColorWeight, TWColor } from "@type/general";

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
