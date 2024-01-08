type CheckboxVariant = "unselect" | "indeterminate" | "selected";
type CheckboxState = "active" | "disabled";
export type CheckboxSize = "medium" | "small";

const EnumSize: Record<CheckboxSize, string> = {
  medium: "h-6 w-6",
  small: "h-5 w-5",
};

const EnumStyle = {
  unselect: {
    active: "",
    disabled: "",
  },
};

export { EnumSize, EnumStyle };
