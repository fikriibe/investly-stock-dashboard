import { TWColor, TextVariant } from "@type/general";
import { Typograhpy } from "@utils/contants";
import React, { FC, HTMLProps, useMemo } from "react";

interface MyTextProps {
  variant?: TextVariant;
  containerStyle?: HTMLProps<HTMLElement>["className"];
  children?: string | React.ReactNode;
  color?: `text-${TWColor}`;
  textClass?: string;
  testId?: string;
}

const MyText: FC<MyTextProps> = ({
  containerStyle,
  children,
  variant,
  color,
  textClass,
  testId,
}) => {
  const renderVariant = Typograhpy[variant ?? "paragraph-md"];

  const renderColor = color ?? "text-neutral-300";

  const renderContent = useMemo(() => {
    let style = `font-inter ${renderColor} ${renderVariant} ${textClass ?? ""}`;
    if (typeof children === "string") {
      return (
        <p data-testid={`my-text-${testId}`} className={style}>
          {children}
        </p>
      );
    }
    return <div className={style}>{children}</div>;
  }, [children, renderColor, renderVariant, testId, textClass]);

  if (containerStyle) {
    return (
      <div
        data-testid={`my-text-container-${testId}`}
        className={containerStyle}
      >
        {renderContent}
      </div>
    );
  }
  return renderContent;
};

export default MyText;
