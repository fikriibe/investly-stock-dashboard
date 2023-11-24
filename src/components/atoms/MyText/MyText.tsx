import { TWColor, TextVariant } from "@type/general";
import { Typograhpy } from "@utils/contants";
import React, { FC, HTMLProps, useMemo } from "react";

interface MyTextProps {
  variant?: TextVariant;
  containerStyle?: HTMLProps<HTMLElement>["className"];
  children?: string | React.ReactNode;
  color?: `text-${TWColor}`;
}

const MyText: FC<MyTextProps> = ({
  containerStyle,
  children,
  variant,
  color,
}) => {
  const renderVariant = Typograhpy[variant ?? "paragraph-md"];

  const renderColor = useMemo(() => {
    if (!color) {
      return "text-neutral-300";
    }
    return color;
  }, [color]);

  const renderContent = useMemo(
    () => (
      <p className={`font-inter ${renderColor} ${renderVariant}`}>{children}</p>
    ),
    [children, renderColor, renderVariant]
  );
  if (containerStyle) {
    return <div className={containerStyle}>{renderContent}</div>;
  }
  return renderContent;
};

export default MyText;
