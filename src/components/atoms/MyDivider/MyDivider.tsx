import React, { FC } from "react";
import { MyText } from "..";

type DividerDirection = "horizontal" | "vertical";
type DividerVariant = "line" | "dashed" | "line-4px" | "block" | "center-text";

interface MyDividerProps {
  direction?: DividerDirection;
  variant?: DividerVariant;
  textCenter?: string;
  className?: string;
}

const EnumStyle: Record<DividerDirection, Record<DividerVariant, string>> = {
  horizontal: {
    line: "border-b border-neutral-700 h-[1px] w-full",
    dashed: "border-b border-neutral-600 border-dashed h-[1px] w-full",
    "line-4px": "border-b-4 border-neutral-600 h-[4px] w-full",
    block: "border-b-8 border-neutral-600 h-[4px] w-full",
    "center-text": "",
  },
  vertical: {
    line: "border-b border-neutral-700 w-[1px] h-full",
    dashed: "border-b border-neutral-600 border-dashed w-[1px] h-full",
    "line-4px": "border-b-4 border-neutral-600 w-[4px] h-full",
    block: "border-b-8 border-neutral-600 w-[4px] h-full",
    "center-text": "",
  },
};

const MyDivider: FC<MyDividerProps> = ({
  className,
  direction = "horizontal",
  variant = "line",
  textCenter,
}) => {
  const style = EnumStyle[direction][variant];
  if (variant === "center-text") {
    return (
      <div
        data-testid="my-divider"
        className={`w-full flex justify-center items-center  relative ${className}`}
      >
        <div className="w-full h-[1px] bg-neutral-600" />
        <MyText
          variant="paragraph-sm"
          containerStyle="absolute bg-surface px-6 -top-2"
          color="text-neutral-500"
        >
          {textCenter}
        </MyText>
      </div>
    );
  }
  return <div data-testid="my-divider" className={`${style} ${className}`} />;
};

export default MyDivider;
