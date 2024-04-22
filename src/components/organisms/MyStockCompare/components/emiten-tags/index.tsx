import { MyIcon, MyText } from "@components/atoms";
import React, { FC, useCallback } from "react";

type Props = {
  name: string;
  code: string;
  color: string;
  onClick?: (emiten: string) => void;
  useTags?: boolean;
};

const EmitenTags: FC<Props> = ({ name, code, color, onClick, useTags }) => {
  const isIHSG = code === "IHSG";
  const display = `${isIHSG ? "IHSG" : name + " (" + code + ")"}`;
  const backGround = { backgroundColor: color };
  const onClickItem = useCallback(() => {
    onClick?.(code);
  }, [code, onClick]);

  return (
    <button
      type="button"
      className="rounded-full h-8 px-4 border items-center border-neutral-600 gap-2 flex flex-row w-fit hover:bg-neutral-700"
      onClick={onClickItem}
    >
      {useTags && <div className={`h-2 w-2 rounded-full`} style={backGround} />}
      <MyText variant="button-sm" color="text-neutral-100">
        {display}
      </MyText>
      <MyIcon name="times" size={12} />
    </button>
  );
};

export default EmitenTags;
