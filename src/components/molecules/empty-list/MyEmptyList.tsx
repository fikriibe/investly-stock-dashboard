import { MyButton, MyIcon, MyText } from "@components/atoms";
import React, { FC } from "react";

interface MyEmptyListProps {
  onRefresh?: () => void;
  description?: string;
}

const MyEmptyList: FC<MyEmptyListProps> = ({ onRefresh, description }) => {
  const content =
    description ??
    "Whoops, system hiccup! No worries, we’ll have it up ASAP. Thanks foryour patience!";
  return (
    <div className="items-center flex flex-col justify-center">
      <MyIcon name="wind" size={32} fill="neutral-100" />
      <MyText
        variant="paragraph-sm"
        color="text-neutral-500"
        containerStyle="my-3"
        testId="description-empty-list"
      >
        {content}
      </MyText>
      <MyButton variant="teriary" onClick={onRefresh} size="small">
        <MyIcon name="redo" fill="primary-300" size={12} />
        <MyText
          variant="button-sm"
          color="text-primary-300"
          testId="refresh-button-empty-list"
        >
          Refresh
        </MyText>
      </MyButton>
    </div>
  );
};

export default MyEmptyList;
