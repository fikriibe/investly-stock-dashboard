export function generateTwColor(color?: string) {
  if (!color) {
    return "neutral-600";
  }
  if (!color?.includes("-")) {
    return `${color}-600`;
  }
  return color;
}
