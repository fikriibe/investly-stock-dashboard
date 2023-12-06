const myTextInputFocusClass =
  "focus:bg-primary-100 focus:border-primary-600 dark:focus:bg-neutral-700 dark:focus:border-primary-300";

export const myTextInputTheme = {
  field: {
    input: {
      base: "px-4 text-neutral-700 dark:text-neutral-100 block w-full border focus:outline-none",
      colors: {
        gray: `bg-neutral-200 border-neutral-300 dark:bg-neutral-700 dark:border-neutral-600 ${myTextInputFocusClass}`,
        success: `bg-success-100 border-success-300 dark:bg-neutral-700 dark:border-success-300 ${myTextInputFocusClass}`,
        failure: `bg-error-100 border-error-300 dark:bg-neutral-700 dark:border-error-300 ${myTextInputFocusClass}`,
      },
      sizes: {
        large: "text-[16px] leading-[24px] py-3",
        medium: "text-[14px] leading-[20px] py-[10px]",
        small: "text-[12px] leading-[16px] py-[7px]",
      },
    },
  },
};

export const myTextInputLabelTheme = {
  root: {
    disabled: "opacity-50",
  },
};
