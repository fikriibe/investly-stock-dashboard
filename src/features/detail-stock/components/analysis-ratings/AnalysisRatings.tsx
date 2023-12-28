import React, { FC, useMemo } from "react";
import { MyText } from "@components/atoms";
import MyTable from "@components/molecules/table";
import { GetAnalaysisRating } from "@infra/services/analysis/type";
import { analysisColumn } from "./config";
import { MyEmptyList } from "@components/molecules";

type AnalysisRatingProps = {
  data: GetAnalaysisRating.Response["data"];
  isLoading?: boolean;
  isError?: boolean;
  onRefresh?: () => void;
};

type AnalysisCountBarProps = {
  totalData?: number;
  buyAmount?: number;
  sellAmount?: number;
};

const AnalysisRatings: FC<AnalysisRatingProps> = ({
  data = [],
  isLoading,
  isError,
  onRefresh,
}) => {
  // TODO: REPLACE TYPE
  const resolveData = useMemo(() => {
    if (isLoading) {
      return new Array(6).fill("")?.map((_item, id) => ({ id } as any));
    }
    return data.map((item, idx) => ({ id: idx, ...item } as any));
  }, [data, isLoading]);

  return (
    <div className="border border-neutral-600 rounded-[12px] w-1/2 overflow-hidden">
      {!!resolveData.length && !isError && !isLoading ? (
        <>
          <div className="p-4 border-b border-neutral-700">
            <MyText variant="heading-md" containerStyle="mb-4">
              Analyst ratings
            </MyText>
            <AnalysisCountBar
              totalData={resolveData.length}
              buyAmount={
                resolveData.filter((item) => item.action === "BUY").length
              }
              sellAmount={
                resolveData.filter((item) => item.action === "SELL").length
              }
            />
          </div>
          <div className="h-[300px] relative overflow-y-auto">
            <MyTable data={resolveData} columns={analysisColumn} />
          </div>
        </>
      ) : (
        <div className="flex items-center justify-center h-[400px]">
          <MyEmptyList onRefresh={onRefresh} />
        </div>
      )}
    </div>
  );
};

//#region CHILD COMPONENT
const AnalysisCountBar: FC<AnalysisCountBarProps> = ({
  totalData = 0,
  buyAmount = 0,
  sellAmount = 0,
}) => {
  const buyPercentage = Math.round((buyAmount / totalData) * 100);
  const sellPercentage = Math.round((sellAmount / totalData) * 100);
  const buyWidth = `w-[${buyPercentage}%]`;
  const sellWidth = `w-[${sellPercentage}%]`;

  return (
    <div className="w-full flex flex-col">
      <div className="border border-neutral-600 rounded-full w-full h-12 flex overflow-hidden">
        <div
          className={`flex ${buyWidth} bg-success-500 h-full items-center justify-start pl-4`}
        >
          <MyText variant="heading-md" color="text-neutral-700">
            {`${buyPercentage}% Buy`}
          </MyText>
        </div>
        <div
          className={`flex ${sellWidth} bg-error-500 h-full items-center justify-end pr-4`}
        >
          <MyText variant="heading-md" color="text-neutral-700">
            {`${sellPercentage}% Sell`}
          </MyText>
        </div>
      </div>
      <div className="flex justify-between px-4 mt-2">
        <MyText variant="paragraph-sm">{buyAmount}</MyText>
        <MyText variant="paragraph-sm" color="text-neutral-500">
          Analysis
        </MyText>
        <MyText variant="paragraph-sm">{sellAmount}</MyText>
      </div>
    </div>
  );
};

//#endregion

export default AnalysisRatings;
