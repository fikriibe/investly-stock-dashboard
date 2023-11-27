import { ColorVariant, ColorWeight } from "@type/general";
import colors from "src/styles/colors";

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
