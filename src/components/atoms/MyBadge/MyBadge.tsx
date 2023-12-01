import { TWColor, TextVariant } from "@type/general"
import React, { FC, useMemo } from "react"
import { MyText } from ".."
import MyIcon, { IconName } from "../MyIcon/MyIcon"

type MyBadgeVariant = "primary" | "secondary" | "tertiary"
type MyBadgeColor = "highlight" | "warning" | "success" | "error" | "neutral"
type MyBadgeSize = "md" | "sm" | "xs"

interface MyBadgeProps {
  size?: MyBadgeSize
  variant: MyBadgeVariant
  color?: MyBadgeColor
  children?: React.ReactNode | string
  leftIcon?: IconName
  rightIcon?: IconName
  onClick?: () => void
}

const EnumContentStyle: Record<
  MyBadgeSize,
  {
    "text-variant": TextVariant
    spacing: string
    "icon-size": number
  }
> = {
  md: {
    "text-variant": "label-sm",
    spacing: "py-0.5",
    "icon-size": 16,
  },
  sm: {
    "text-variant": "label-xs",
    spacing: "py-0.25",
    "icon-size": 12,
  },
  xs: {
    "text-variant": "label-xxs",
    spacing: "py-0.25",
    "icon-size": 12,
  },
}

const EnumVariantStyle: Record<
  MyBadgeVariant,
  Record<
    MyBadgeColor,
    {
      background: string
      text: `text-${TWColor}`
    }
  >
> = {
  primary: {
    highlight: {
      background: "bg-primary-600",
      text: "text-neutral-100",
    },
    error: {
      background: "bg-error-600",
      text: "text-neutral-100",
    },
    neutral: {
      background: "bg-neutral-600",
      text: "text-neutral-100",
    },
    success: {
      background: "bg-success-600",
      text: "text-neutral-100",
    },
    warning: {
      background: "bg-warning-600",
      text: "text-neutral-100",
    },
  },
  secondary: {
    highlight: {
      background: "bg-neutral-100",
      text: "text-primary-600",
    },
    error: {
      background: "bg-neutral-100",
      text: "text-error-600",
    },
    neutral: {
      background: "bg-neutral-100",
      text: "text-neutral-700",
    },
    success: {
      background: "bg-neutral-100",
      text: "text-success-600",
    },
    warning: {
      background: "bg-neutral-100",
      text: "text-warning-600",
    },
  },
  tertiary: {
    highlight: {
      background: "bg-primary-100",
      text: "text-primary-600",
    },
    error: {
      background: "bg-error-100",
      text: "text-error-600",
    },
    neutral: {
      background: "bg-neutral-300",
      text: "text-neutral-700",
    },
    success: {
      background: "bg-success-100",
      text: "text-success-600",
    },
    warning: {
      background: "bg-warning-300",
      text: "text-warning-600",
    },
  },
}

const MyBadge: FC<MyBadgeProps> = ({
  size,
  color,
  variant,
  children,
  leftIcon,
  rightIcon,
  onClick,
}) => {
  const withIcon = rightIcon || leftIcon
  const bgColor = EnumVariantStyle[variant][color ?? "highlight"]["background"]
  const textColor = EnumVariantStyle[variant][color ?? "highlight"]["text"]

  const content = useMemo(() => {
    if (typeof children === "string") {
      return (
        <div
          className={`${bgColor} flex px-2 flex-row shrink-1 justify-center items-center rounded-full`}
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
      )
    }
    return children
  }, [bgColor, children, leftIcon, rightIcon, size, textColor, withIcon])

  return (
    <button data-testid="my-badge" onClick={onClick}>
      {content}
    </button>
  )
}

export default MyBadge
