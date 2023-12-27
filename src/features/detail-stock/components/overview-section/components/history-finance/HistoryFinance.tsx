import { MyText } from "@components/atoms";
import { MyTable } from "@components/molecules/table";
import React from "react";
import {
  dummyBalanceSheet,
  dummyCashflow,
  dummyIncomeStatement,
  periodeColumnGenerator,
} from "./config";

const HistoryFinance = () => {
  return (
    <div className="border border-neutral-500 rounded-[12px] py-4">
      <MyText variant="heading-md" containerStyle="px-4">
        History Finance
      </MyText>
      <div className="p-4">
        <div className="rouned rounded-[12px] border border-neutral-500 overflow-hidden">
          <div className="p-4 border-b border-neutral-500">
            <MyText variant="heading-md">Income Statement</MyText>
            <MyText
              variant="paragraph-sm"
              color="text-neutral-500"
              containerStyle="mt-1"
            >
              Last Update 11 Dec 2023
            </MyText>
          </div>
          <MyTable
            data={dummyIncomeStatement}
            columns={periodeColumnGenerator("21")}
          />
        </div>
      </div>
      <div className="p-4">
        <div className="rouned rounded-[12px] border border-neutral-500 overflow-hidden">
          <div className="p-4 border-b border-neutral-500">
            <MyText variant="heading-md">Balance Sheet</MyText>
            <MyText
              variant="paragraph-sm"
              color="text-neutral-500"
              containerStyle="mt-1"
            >
              Last Update 11 Dec 2023
            </MyText>
          </div>
          <MyTable
            data={dummyBalanceSheet}
            columns={periodeColumnGenerator("21")}
          />
        </div>
      </div>
      <div className="p-4">
        <div className="rouned rounded-[12px] border border-neutral-500 overflow-hidden">
          <div className="p-4 border-b border-neutral-500">
            <MyText variant="heading-md">Cashflow</MyText>
            <MyText
              variant="paragraph-sm"
              color="text-neutral-500"
              containerStyle="mt-1"
            >
              Last Update 11 Dec 2023
            </MyText>
          </div>
          <MyTable
            data={dummyCashflow}
            columns={periodeColumnGenerator("21")}
          />
        </div>
      </div>
    </div>
  );
};

export default HistoryFinance;
