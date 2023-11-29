import React, { FC, useMemo } from "react";
import { IndexCard } from "../IndexCard";
import { MyText } from "@components/atoms";

interface IndexListProp {
  data: any[];
}

const IndexList: FC<IndexListProp> = ({ data }) => {
  const dummy = useMemo(() => {
    return [
      { id: 1, data },
      { id: 2, data },
      { id: 3, data },
    ];
  }, [data]);
  return (
    <div className="mb-6 w-full border-b border-neutral-600 pb-8">
      <MyText containerStyle="mb-4" variant="heading-xl">
        Index
      </MyText>
      <div className="flex flex-row">
        {dummy.map((item, idx) => (
          <IndexCard key={idx} data={item.data} containerStyle="mr-4" />
        ))}
      </div>
    </div>
  );
};

export default IndexList;
