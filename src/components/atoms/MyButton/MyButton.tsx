import { ColorType } from "@type/general";
import React, { ButtonHTMLAttributes, FC, MouseEventHandler } from "react";
import {
  BUTTON_CLASS,
  BUTTON_SIZES,
  ButtonSize,
  ButtonVariant,
} from "./config";
import { Spinner } from "flowbite-react";

interface Props
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onClick"> {
  size?: ButtonSize;
  variant?: ButtonVariant;
  color?: keyof ColorType;
  isFull?: boolean;
  isIcon?: boolean;
  href?: string;
  target?: string;
  isLoading?: boolean;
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
  isLoading,
  ...props
}) => {
  const classWidth = isFull ? "w-full" : "w-fit";
  const classBorder = variant === "secondary" ? "border" : "";
  const classes = `disabled:opacity-90 rounded-3xl font-bold relative ${variant} ${classWidth} ${classBorder} ${BUTTON_CLASS[variant][color]}`;
  const _disabled = disabled || isLoading;

  const child = (
    <>
      {isLoading && (
        <div
          data-testid="spinner-button"
          className="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]"
        >
          <Spinner
            color="success"
            size={["large", "medium"].includes(size) ? "md" : "sm"}
          />
        </div>
      )}
      <span
        data-testid="content-button"
        className={`${BUTTON_SIZES[size]} ${!isIcon ? "px-[16px]" : ""} ${
          isLoading ? "invisible" : "visible"
        } flex items-center justify-center gap-2 group-[.link]/button:h-[unset]`}
      >
        {children}
      </span>
    </>
  );

  if (href && !_disabled) {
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
      disabled={_disabled}
      {...props}
    >
      {child}
    </button>
  );
};

export default MyButton;
