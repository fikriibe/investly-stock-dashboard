import { TWColor, TextVariant } from "@type/general"

export type MyBadgeVariant = "primary" | "secondary" | "tertiary"
export type MyBadgeColor =
  | "highlight"
  | "warning"
  | "success"
  | "error"
  | "neutral"
export type MyBadgeSize = "md" | "sm" | "xs"

export const EnumContentStyle: Record<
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

export const EnumVariantStyle: Record<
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
      background: "bg-surface border border-primary-600",
      text: "text-primary-600",
    },
    error: {
      background: "bg-surface border border-error-600",
      text: "text-error-600",
    },
    neutral: {
      background: "bg-surface border border-neutral-600",
      text: "text-neutral-700",
    },
    success: {
      background: "bg-surface border border-success-600",
      text: "text-success-600",
    },
    warning: {
      background: "bg-surface border border-warning-600",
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
