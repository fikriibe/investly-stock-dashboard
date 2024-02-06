import React, { FC, useMemo } from "react";
import MyIcon, { IconName } from "../MyIcon/MyIcon";
import { MyText } from "..";
import { TWColor, TextVariant } from "@type/general";

type FilterSize = "sm" | "md";

interface MyFilterProps {
  active?: boolean;
  disabled?: boolean;
  size?: FilterSize;
  onClick?: (e?: React.MouseEvent<HTMLButtonElement>) => void;
  children?: React.ReactNode | string;
  leftIcon?: IconName;
  rightIcon?: IconName;
  isFull?: boolean;
}

const EnumIconSize: Record<FilterSize, number> = {
  sm: 12,
  md: 16,
};

const EnumTextVariant: Record<FilterSize, TextVariant> = {
  sm: "heading-sm",
  md: "heading-xs",
};

const EnumStyle = {
  active: {
    enabled: {
      textColor: "neutral-700",
      containerStyle:
        "bg-neutral-100 hover:bg-neutral-400 active:bg-neutral-500 border border-neutral-100 hover:border-neutral-400",
    },
    disabled: {
      textColor: "neutral-100",
      containerStyle: "bg-neutral-400",
    },
  },
  inactive: {
    enabled: {
      textColor: "neutral-100",
      containerStyle:
        "bg-surface border border-neutral-300 active:bg-neutral-700 hover:bg-neutral-600 hover:border-neutral-600",
    },
    disabled: {
      textColor: "neutral-400",
      containerStyle: "bg-neutral-100 border border-neutral-400",
    },
  },
};

const MyFilter: FC<MyFilterProps> = ({
  children,
  leftIcon,
  rightIcon,
  size,
  active,
  disabled,
  isFull,
  onClick,
}) => {
  const state = active ? "active" : "inactive";
  const disabledState = disabled ? "disabled" : "enabled";
  const textVariant = EnumTextVariant[size ?? "md"];
  const textColor = EnumStyle[state][disabledState].textColor as TWColor;
  const containerStyle = EnumStyle[state][disabledState].containerStyle;

  const content = useMemo(() => {
    if (typeof children === "string") {
      return (
        <div
          className={`px-4 flex flex-row justify-center items-center rounded-full ${
            size === "md" ? "h-10" : "h-8"
          } ${containerStyle}`}
        >
          {leftIcon && (
            <MyIcon
              name={leftIcon}
              size={EnumIconSize[size ?? "md"]}
              fill={textColor}
              className="mr-2"
            />
          )}
          <MyText variant={textVariant} color={`text-${textColor}`}>
            {children}
          </MyText>
          {rightIcon && (
            <MyIcon
              name={rightIcon}
              size={EnumIconSize[size ?? "md"]}
              fill={textColor}
              className="ml-2"
            />
          )}
        </div>
      );
    }
    return children;
  }, [
    children,
    containerStyle,
    leftIcon,
    rightIcon,
    size,
    textColor,
    textVariant,
  ]);

  return (
    <button
      data-testid="my-filter"
      onClick={onClick}
      disabled={disabled}
      className={`${isFull ? "w-full" : "w-fit"}`}
    >
      {content}
    </button>
  );
};

export default MyFilter;
