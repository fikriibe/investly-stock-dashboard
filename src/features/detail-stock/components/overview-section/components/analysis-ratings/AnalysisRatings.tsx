import { MyTable } from "@components/molecules/table";
import React from "react";
import { MarketOverviewItem } from "../../../../../market-overview/components/table/config";
import { MyIcon, MyText } from "@components/atoms";

const AnalysisRatings = () => {
  return (
    <div className="border border-neutral-500 rounded-[12px] w-1/2 overflow-hidden">
      <div className="p-4 border-b border-neutral-700">
        <MyText variant="heading-md" containerStyle="mb-4">
          Analyst ratings
        </MyText>
        <AnalysisCountBar />
      </div>
      <div className="h-[300px] relative overflow-y-auto">
        <MyTable
          data={Array(10)
            .fill("")
            .map((_, id) => ({ id } as unknown as MarketOverviewItem))}
          columns={[
            {
              label: "Company",
              renderCell: (item) => {
                return (
                  <div className="flex items-center gap-2">
                    <MyIcon
                      name="arrow-down-line"
                      size={16}
                      fill="primary-300"
                    />
                    <MyText variant="paragraph-md" color="text-primary-300">
                      Bahana Sekuritas
                    </MyText>
                  </div>
                );
              },
            },
            {
              label: "Initial Price",
              renderCell: (item) => {
                return <MyText variant="paragraph-md">Rp8,875</MyText>;
              },
            },
            {
              label: "Target Price",
              renderCell: (item) => {
                return <MyText variant="paragraph-md">Rp8,875</MyText>;
              },
            },
            {
              label: "Action",
              renderCell: (item) => {
                return (
                  <MyText variant="paragraph-md" color="text-success-300">
                    BUY
                  </MyText>
                );
              },
            },
          ]}
        />
      </div>
    </div>
  );
};

const AnalysisCountBar = () => {
  return (
    <div className="w-full flex flex-col">
      <div className="border border-neutral-600 rounded-full w-full h-12 flex overflow-hidden">
        <div className=" flex w-3/4 bg-success-500 h-full items-center justify-start pl-4">
          <MyText variant="heading-md" color="text-neutral-700">
            80% Buy
          </MyText>
        </div>
        <div className="flex w-1/4 bg-error-500 h-full items-center justify-end pr-4">
          <MyText variant="heading-md" color="text-neutral-700">
            20% Buy
          </MyText>
        </div>
      </div>
      <div className="flex justify-between px-4 mt-2">
        <MyText variant="paragraph-sm">8</MyText>
        <MyText variant="paragraph-sm" color="text-neutral-500">
          Analysis
        </MyText>
        <MyText variant="paragraph-sm">2</MyText>
      </div>
    </div>
  );
};

export default AnalysisRatings;
