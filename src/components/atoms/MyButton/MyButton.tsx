import { ColorType } from "@type/general";
import React, { ButtonHTMLAttributes, FC, MouseEventHandler } from "react";
import {
  BUTTON_CLASS,
  BUTTON_SIZES,
  ButtonSize,
  ButtonVariant,
} from "./config";

interface Props
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onClick"> {
  size?: ButtonSize;
  variant?: ButtonVariant;
  color?: keyof ColorType;
  isFull?: boolean;
  isIcon?: boolean;
  href?: string;
  target?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement | HTMLButtonElement>;
}

const MyButton: FC<Props> = ({
  children,
  size = "medium",
  variant = "primary",
  color = "primary",
  isFull,
  href,
  target,
  disabled,
  onClick,
  isIcon,
  ...props
}) => {
  const classWidth = isFull ? "w-full" : "w-fit";
  const classBorder = variant === "secondary" ? "border" : "";
  const classes = `disabled:opacity-90 rounded-3xl font-bold ${variant} ${classWidth} ${classBorder} ${BUTTON_CLASS[variant][color]}`;

  const child = (
    <span
      data-testid="content-button"
      className={`${BUTTON_SIZES[size]} ${
        !isIcon ? "px-[16px]" : ""
      } flex items-center justify-center gap-2 group-[.link]/button:h-[unset]`}
    >
      {children}
    </span>
  );

  if (href && !disabled) {
    return (
      <a
        href={href}
        target={target}
        className={classes}
        onClick={onClick}
        data-testid="button"
      >
        {child}
      </a>
    );
  }

  return (
    <button
      onClick={onClick}
      data-testid="button"
      className={classes}
      disabled={disabled}
      {...props}
    >
      {child}
    </button>
  );
};

export default MyButton;
