import { storage } from "@infra/libs/storage/localPersist";
import { getTwColor } from "@utils/color";
import { SVGProps } from "react";

export type MyTextInputSize = "large" | "medium" | "small";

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
    rightIcon: {
      base: "absolute inset-y-0 right-0 flex items-center pr-2 group-[.right-icon]/input:pointer-events-none  group-[.right-icon]/input:pr-4",
    },
    icon: {
      base: "absolute inset-y-0 left-0 flex items-center pl-2 group-[.icon]/input:pointer-events-none group-[.icon]/input:pl-4",
    },
  },
};

export const myTextInputLabelTheme = {
  root: {
    disabled: "opacity-50",
  },
};

export function textInputGeneratePropsIcon(
  size: MyTextInputSize
): SVGProps<SVGElement> {
  const isDark = storage.get("THEME") === "dark";
  const BASE_SIZE: Record<MyTextInputSize, string> = {
    large: "20px",
    medium: "16px",
    small: "12px",
  };

  return {
    width: BASE_SIZE[size],
    height: BASE_SIZE[size],
    fontSize: size,
    fill: getTwColor(`neutral-${isDark ? "400" : "500"} `),
    className: `w-${BASE_SIZE[size]} h-${BASE_SIZE[size]} text-neutral-500 dark:text-neutral-400`,
  };
}
