import React, { FC, HTMLProps, useMemo } from "react";

//TODO: LATER MATCH WITH NEW DESIGN SYSTEM
type TextVariant = "paragraph" | "heading";
type TextSize = "sm" | "md" | "lg" | "xl";

interface MyTextProps {
  variant?: TextVariant;
  size?: TextSize;
  containerStyle?: HTMLProps<HTMLElement>["className"];
  children?: string | React.ReactNode;
}

const EnumVariant: Record<TextVariant, string> = {
  heading: "font-bold",
  paragraph: "font-normal",
};

const EnumSize: Record<TextSize, string> = {
  sm: "text-sm",
  md: "text-base",
  lg: "text-lg",
  xl: "text-xl",
};

const MyText: FC<MyTextProps> = ({
  containerStyle,
  children,
  variant,
  size,
}) => {
  const renderVariant = EnumVariant[variant ?? "paragraph"];
  const renderSize = EnumSize[size ?? "md"];
  const renderContent = useMemo(
    () => <p className={`${renderVariant} ${renderSize}`}>{children}</p>,
    [children, renderSize, renderVariant]
  );
  if (containerStyle) {
    return <div className={containerStyle}>{renderContent}</div>;
  }
  return renderContent;
};

export default MyText;
