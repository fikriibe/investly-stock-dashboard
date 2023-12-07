import { TWColor, TextVariant } from "@type/general"
import { Typograhpy } from "@utils/contants"
import React, { FC, HTMLProps, useMemo } from "react"

interface MyTextProps {
  variant?: TextVariant
  containerStyle?: HTMLProps<HTMLElement>["className"]
  children?: string | React.ReactNode
  color?: `text-${TWColor}`
  textClass?: string
}

const MyText: FC<MyTextProps> = ({
  containerStyle,
  children,
  variant,
  color,
  textClass,
}) => {
  const renderVariant = Typograhpy[variant ?? "paragraph-md"]

  const renderColor = color ?? "text-neutral-300"

  const renderContent = useMemo(
    () => (
      <p
        className={`font-inter ${renderColor} ${renderVariant} ${
          textClass ?? ""
        }`}
      >
        {children}
      </p>
    ),
    [children, renderColor, renderVariant, textClass]
  )
  if (containerStyle) {
    return <div className={containerStyle}>{renderContent}</div>
  }
  return renderContent
}

export default MyText
