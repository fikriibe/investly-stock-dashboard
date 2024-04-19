import { MyText } from "@components/atoms";
import MyTable from "@components/molecules/table/MyTable";
import React from "react";
import { dummyData, tableColumn } from "./config";

const TopHoldings = () => {
  const percentageTextColor = true ? "text-green-300" : "text-red-300";
  return (
    <div className="border border-neutral-500 rounded-[12px]">
      <MyText
        variant="heading-md"
        containerStyle="p-4 border-b border-neutral-700"
      >
        Top 10 Holdings: Rp142M{" "}
        <span className={`font-normal text-sm ${percentageTextColor}`}>
          +24%
        </span>
      </MyText>
      <div>
        <MyTable data={dummyData} columns={tableColumn} isLoading={false} />
      </div>
    </div>
  );
};

export default TopHoldings;
