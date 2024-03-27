import { MyIcon, MyText } from "@components/atoms";
import React, { FC } from "react";

export type AccordionProps = {
  title: string;
  children?: React.ReactNode;
  className?: string;
  isActive?: boolean;
  index: number;
  onClick?: (activeIndex: number) => void;
  maxHeight?: number;
};

const AccordionItem: FC<AccordionProps> = ({
  title,
  children,
  className,
  isActive,
  index,
  maxHeight,
  onClick,
}) => {
  return (
    <button type="button" onClick={() => onClick?.(index)}>
      <div
        className={`flex flex-col w-full border border-neutral-700 bg-surface rounded-[12px] p-4 overflow-hidden min-w-[500px] ${className}`}
        style={{
          transition: "all 0.3s ease-in-out",
          maxHeight: isActive ? maxHeight ?? 200 : 52,
        }}
      >
        <div className="flex w-full justify-between items-center mb-[10px]">
          <div className="w-[90%] max-h-5 truncate overflow-hidden">
            <MyText variant="paragraph-md" textClass="text-left">
              {title}
            </MyText>
          </div>
          <MyIcon size={16} name={isActive ? "chevron-up" : "chevron-down"} />
        </div>
        {children}
      </div>
    </button>
  );
};

export default AccordionItem;
