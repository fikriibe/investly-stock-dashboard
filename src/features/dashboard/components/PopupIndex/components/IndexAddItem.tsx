import { MyIcon, MyText } from "@components/atoms";
import { IconName } from "@components/atoms/MyIcon/MyIcon";
import React, { FC, useCallback } from "react";

interface IndexAddItemProp {
  code: string;
  name: string;
  id: string;
  isSelected?: boolean;
  onAdd?: (id: string) => void;
}

const EnumIcon = {
  selected: {
    name: "check-circle",
    color: "success-300",
  },
  unselected: {
    name: "plus-circle",
    color: "neutral-100",
  },
};

const IndexAddItem: FC<IndexAddItemProp> = ({
  id,
  code,
  name,
  isSelected,
  onAdd,
}) => {
  const handleAdd = useCallback(() => {
    onAdd?.(code);
  }, [code, onAdd]);
  const icon = isSelected ? "selected" : "unselected";
  return (
    <div className="flex flex-row justify-between items-center">
      <div className="flex flex-row gap-2">
        <MyText variant="paragraph-md" color="text-primary-300">
          {code}
        </MyText>
        <MyText variant="paragraph-md" color="text-neutral-100">
          {name}
        </MyText>
      </div>
      <button onClick={handleAdd} className="hover:cursor-pointer">
        <MyIcon
          name={EnumIcon[icon].name as IconName}
          size={20}
          fill={EnumIcon[icon].color}
        />
      </button>
    </div>
  );
};

export default IndexAddItem;
