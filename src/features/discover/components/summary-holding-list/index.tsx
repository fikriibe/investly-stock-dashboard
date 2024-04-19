import MyTable from "@components/molecules/table";
import React from "react";
import {
  dummyData,
  tableColumn,
  nameOption,
  valueOption,
  byBiggestOption,
} from "./config";
import { MySelect, MyText } from "@components/atoms";

const SummaryHoldingList = () => {
  return (
    <div className="mt-6 border border-neutral-600 rounded-[12px] overflow-hidden">
      <section className="p-4 flex w-full border-b border-neutral-600 justify-between items-center">
        <MyText variant="heading-md">Holding List</MyText>
        <section className="gap-4 flex flex-row">
          <MySelect options={nameOption} />
          <MySelect options={valueOption} />
          <MySelect options={byBiggestOption} />
        </section>
      </section>
      <MyTable data={dummyData} columns={tableColumn} isLoading={false} />
    </div>
  );
};
export default SummaryHoldingList;
