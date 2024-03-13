import React, { FC, useMemo } from "react";
import { MyText } from "..";
import MyIcon, { IconName } from "../MyIcon/MyIcon";
import {
  EnumContentStyle,
  EnumVariantStyle,
  MyBadgeColor,
  MyBadgeSize,
  MyBadgeVariant,
} from "./config";

interface MyBadgeProps {
  size?: MyBadgeSize;
  variant: MyBadgeVariant;
  color?: MyBadgeColor;
  children?: React.ReactNode | string;
  leftIcon?: IconName;
  rightIcon?: IconName;
  onClick?: (event?: React.MouseEvent<HTMLButtonElement>) => void;
  fillContent?: boolean;
}

const MyBadge: FC<MyBadgeProps> = ({
  size,
  color,
  variant,
  children,
  leftIcon,
  rightIcon,
  onClick,
  fillContent,
}) => {
  const withIcon = rightIcon || leftIcon;
  const bgColor = EnumVariantStyle[variant][color ?? "highlight"]["background"];
  const textColor = EnumVariantStyle[variant][color ?? "highlight"]["text"];
  const fill = fillContent ? "" : "w-fit";

  const content = useMemo(() => {
    return (
      <div
        className={`${bgColor} ${fill} flex px-2 flex-row shrink-1 justify-center items-center rounded-full`}
      >
        {leftIcon && (
          <MyIcon
            name={leftIcon}
            className="mr-1"
            size={EnumContentStyle[size ?? "md"]["icon-size"]}
            fill={textColor.replace("text-", "")}
          />
        )}
        <MyText
          variant={EnumContentStyle[size ?? "md"]["text-variant"]}
          color={textColor}
          containerStyle={`${
            withIcon ? EnumContentStyle[size ?? "md"]["spacing"] : ""
          }`}
        >
          {children}
        </MyText>
        {rightIcon && (
          <MyIcon
            name={rightIcon}
            className="ml-1"
            size={EnumContentStyle[size ?? "md"]["icon-size"]}
            fill={textColor.replace("text-", "")}
          />
        )}
      </div>
    );
  }, [bgColor, children, fill, leftIcon, rightIcon, size, textColor, withIcon]);

  return (
    <button data-testid="my-badge" onClick={onClick}>
      {content}
    </button>
  );
};

export default MyBadge;
