import { MyButton, MyIcon, MyText } from "@components/atoms";
import React, { FC } from "react";

type Props = {
  className?: string;
};

const MyEmptyStateLock: FC<Props> = ({ className }) => {
  return (
    <div>
      <div
        className={`flex flex-col items-center gap-3 justify-center my-2 min-h-[218px] ${className}`}
      >
        <MyIcon name="lock" width={32} height={32} fill="white" />
        <MyText
          variant="heading-md"
          color="text-neutral-100"
          textClass="text-center w-[70%]"
        >
          Upgrade your membership for full access
        </MyText>
        <MyText
          variant="paragraph-sm"
          color="text-neutral-500"
          textClass="text-center w-[70%]"
        >
          Upgrade membership now and gain legal access to our charts, data and
          other best features
        </MyText>
        <MyText
          variant="paragraph-sm"
          color="text-neutral-500"
          textClass="text-center w-[70%]"
        >
          Your free trial has ended
        </MyText>
        {/* TODO: NEED TO ADD ONCLICK FUNCTION WHEN PAGE PLAN ARE READY */}
        <MyButton size="small" variant="primary" onClick={() => {}}>
          Unlock Now
        </MyButton>
      </div>
    </div>
  );
};

export default MyEmptyStateLock;
