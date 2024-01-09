import { ColorType } from "@type/general";
import React, {
  ButtonHTMLAttributes,
  FC,
  MouseEventHandler,
  forwardRef,
  Ref,
} from "react";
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
  ref?: Ref<HTMLButtonElement>;
  containerStyle?: string;
}

const MyButton: FC<Props> = forwardRef(
  (
    {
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
      containerStyle,
      ...props
    },
    ref: Ref<HTMLButtonElement>
  ) => {
    const classWidth = isFull ? "w-full" : "w-fit";
    const classBorder = variant === "secondary" ? "border" : "";
    const classes = `disabled:opacity-90 rounded-3xl font-bold ${variant} ${classWidth} ${classBorder} ${BUTTON_CLASS[variant][color]} ${containerStyle}`;
    const _disabled = disabled || isLoading;

    const child = (
      <span
        data-testid="content-button"
        className={`${BUTTON_SIZES[size]} ${
          !isIcon ? "px-[16px]" : ""
        } flex items-center justify-center gap-2 group-[.link]/button:h-[unset]`}
      >
        {isLoading ? (
          <Spinner
            data-testid="spinner-button"
            color="success"
            size={["large", "medium"].includes(size) ? "md" : "sm"}
          />
        ) : (
          children
        )}
      </span>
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
        ref={ref}
        {...props}
      >
        {child}
      </button>
    );
  }
);

MyButton.displayName = "MyButton";

export default MyButton;
