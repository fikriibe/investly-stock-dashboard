import { ColorType } from "@type/general";

export type ButtonSize = "large" | "medium" | "small" | "x-small";

export type ButtonVariant = "primary" | "secondary" | "teriary" | "link";

export const BUTTON_WITH_CONTAINER: ButtonVariant[] = ["primary", "teriary"];

export const BUTTON_SIZES: Record<ButtonSize, string> = {
  "x-small": "h-6 min-w-6 px-[6px] text-[10px] leading-[16px]",
  small: "h-8 min-w-8 px-2 text-[12px] leading-[18px]",
  medium: "h-10 min-w-10 px-[10px] text-sm",
  large: "h-12 min-w-12 px-3 text-base",
};

const disabledClass = {
  contained: "disabled:bg-neutral-400 dark:disabled:bg-neutral-500",
  text: "disabled:text-neutral-400",
};

export const BUTTON_CLASS: Record<
  ButtonVariant,
  Record<keyof ColorType, string>
> = {
  primary: {
    primary: `bg-primary-600 text-white hover:bg-primary-700 dark:bg-primary-300 dark:text-neutral-700 dark:bg-primary-400 ${disabledClass.contained}`,
    secondary: `bg-secondary-600 text-white hover:bg-secondary-700 dark:bg-secondary-300 dark:text-neutral-700 dark:bg-secondary-400 ${disabledClass.contained}`,
    error: `bg-error-600 text-white hover:bg-error-700 dark:bg-error-300 dark:text-neutral-700 dark:bg-error-400 ${disabledClass.contained}`,
    warning: `bg-warning-600 text-white hover:bg-warning-700 dark:bg-warning-300 dark:text-neutral-700 dark:bg-warning-400 ${disabledClass.contained}`,
    success: `bg-success-600 text-white hover:bg-success-700 dark:bg-success-300 dark:text-neutral-700 dark:bg-success-400 ${disabledClass.contained}`,
    neutral: `bg-neutral-600 text-white hover:bg-neutral-700 dark:bg-neutral-300 dark:text-neutral-700 dark:bg-neutral-400 ${disabledClass.contained}`,
  },
  secondary: {
    primary: `hover:bg-primary-100 text-primary-600 border-primary-600 hover:text-primary-700 dark:border-primary-300 dark:text-primary-300 dark:bg-neutral-800 hover:dark:border-primary-300 hover:dark:text-primary-300 hover:dark:bg-neutral-600 ${disabledClass.contained}`,
    secondary: `hover:bg-secondary-100 text-secondary-600 border-secondary-600 hover:text-secondary-700 dark:border-secondary-300 dark:text-secondary-300 dark:bg-neutral-800 hover:dark:border-secondary-300 hover:dark:text-secondary-300 hover:dark:bg-neutral-600 ${disabledClass.contained}`,
    error: `hover:bg-error-100 text-error-600 border-error-600 hover:text-error-700 dark:border-error-300 dark:text-error-300 dark:bg-neutral-800 hover:dark:border-error-300 hover:dark:text-error-300 hover:dark:bg-neutral-600 ${disabledClass.contained}`,
    warning: `hover:bg-warning-100 text-warning-600 border-warning-600 hover:text-warning-700 dark:border-warning-300 dark:text-warning-300 dark:bg-neutral-800 hover:dark:border-warning-300 hover:dark:text-warning-300 hover:dark:bg-neutral-600 ${disabledClass.contained}`,
    success: `hover:bg-success-100 text-success-600 border-success-600 hover:text-success-700 dark:border-success-300 dark:text-success-300 dark:bg-neutral-800 hover:dark:border-success-300 hover:dark:text-success-300 hover:dark:bg-neutral-600 ${disabledClass.contained}`,
    neutral: `hover:bg-neutral-100 text-neutral-600 border-neutral-600 hover:text-neutral-700 dark:border-neutral-300 dark:text-neutral-300 dark:bg-neutral-800 hover:dark:border-neutral-300 hover:dark:text-neutral-300 hover:dark:bg-neutral-600 ${disabledClass.contained}`,
  },
  teriary: {
    primary: `bg-primary-100 text-primary-600 hover:text-primary-700 hover:bg-primary-200 dark:bg-neutral-700 dark:text-primary-300 dark:hover:bg-neutral-600 ${disabledClass.contained}`,
    secondary: `bg-secondary-100 text-secondary-600 hover:text-secondary-700 hover:bg-secondary-200 dark:bg-neutral-700 dark:text-secondary-300 dark:hover:bg-neutral-600 ${disabledClass.contained}`,
    error: `bg-error-100 text-error-600 hover:text-error-700 hover:bg-error-200 dark:bg-neutral-700 dark:text-error-300 dark:hover:bg-neutral-600 ${disabledClass.contained}`,
    warning: `bg-warning-100 text-warning-600 hover:text-warning-700 hover:bg-warning-200 dark:bg-neutral-700 dark:text-warning-300 dark:hover:bg-neutral-600 ${disabledClass.contained}`,
    success: `bg-success-100 text-success-600 hover:text-success-700 hover:bg-success-200 dark:bg-neutral-700 dark:text-success-300 dark:hover:bg-neutral-600 ${disabledClass.contained}`,
    neutral: `bg-neutral-100 text-neutral-600 hover:text-neutral-700 hover:bg-neutral-200 dark:bg-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-600 ${disabledClass.contained}`,
  },
  link: {
    primary: `text-primary-600 hover:text-primary-700 dark:text-primary-300 dark:hover:text-neutral-300 ${disabledClass.contained}`,
    secondary: `text-secondary-600 hover:text-secondary-700 dark:text-secondary-300 dark:hover:text-neutral-300 ${disabledClass.contained}`,
    error: `text-error-600 hover:text-error-700 dark:text-error-300 dark:hover:text-neutral-300 ${disabledClass.contained}`,
    warning: `text-warning-600 hover:text-warning-700 dark:text-warning-300 dark:hover:text-neutral-300 ${disabledClass.contained}`,
    success: `text-success-600 hover:text-success-700 dark:text-success-300 dark:hover:text-neutral-300 ${disabledClass.contained}`,
    neutral: `text-neutral-600 hover:text-neutral-700 dark:text-neutral-300 dark:hover:text-neutral-300 ${disabledClass.contained}`,
  },
};
