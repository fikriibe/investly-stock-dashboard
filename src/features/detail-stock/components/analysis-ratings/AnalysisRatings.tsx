import React, { FC, useMemo } from "react";
import { MyText } from "@components/atoms";
import MyTable from "@components/molecules/table";
import { analysisColumn } from "./config";
import { MyEmptyList } from "@components/molecules";
import { StockType } from "@infra/services/stock/type";
import { withPremiumContent } from "@components/template/premium-content";

type AnalysisRatingProps = {
  consensus?: StockType.ConsensusDetail.Response["data"];
  isLoading?: boolean;
  isError?: boolean;
  onRefresh?: () => void;
};

type AnalysisCountBarProps = {
  totalData?: number;
  buyAmount?: number;
  sellAmount?: number;
  buyPercentage?: number;
  sellPercentage?: number;
  isLoading?: boolean;
};

const AnalysisRatings = withPremiumContent<AnalysisRatingProps>(
  ({ consensus, isLoading, isError, onRefresh, isPremium, LockComponent }) => {
    const resolveData = useMemo(() => {
      if (isLoading) {
        return new Array(3).fill("")?.map((_item, id) => ({ id } as any));
      }
      if (!!consensus?.consensus.length) {
        return consensus?.consensus.map(
          ({ code, initial_price, created_at, ...item }) => ({ ...item })
        );
      }
      return [];
    }, [consensus?.consensus, isLoading]);

    const dynamicWidth = useMemo(() => {
      if (resolveData.length <= 6) {
        return "";
      }
      return "h-[300px]";
    }, [resolveData.length]);

    return (
      <div className="border border-neutral-600 rounded-[12px] max-h-[408px] w-1/2 overflow-hidden">
        {isError || !resolveData?.length ? (
          <div className="flex items-center justify-center h-[400px]">
            <MyEmptyList onRefresh={onRefresh} />
          </div>
        ) : (
          <>
            <div className="p-4 border-b border-neutral-700">
              <MyText variant="heading-md" containerStyle="mb-4">
                Analyst ratings
              </MyText>
              {isPremium && (
                <AnalysisCountBar
                  totalData={consensus?.consensus.length ?? 0}
                  buyAmount={consensus?.action?.buy.total}
                  sellAmount={consensus?.action?.sell?.total}
                  buyPercentage={consensus?.action?.buy?.percentage}
                  sellPercentage={consensus?.action?.sell?.percentage}
                  isLoading={isLoading}
                />
              )}
            </div>
            <div className={`overflow-y-scroll ${dynamicWidth}`}>
              {isPremium ? (
                <MyTable
                  data={resolveData}
                  columns={analysisColumn}
                  isLoading={isLoading}
                />
              ) : (
                <LockComponent />
              )}
            </div>
          </>
        )}
      </div>
    );
  },
  true
);

//#region CHILD COMPONENT
const AnalysisCountBar: FC<AnalysisCountBarProps> = ({
  buyAmount = 0,
  sellAmount = 0,
  buyPercentage = 0,
  sellPercentage = 0,
  isLoading = false,
}) => {
  const deficit =
    buyPercentage + sellPercentage < 100
      ? 100 - buyPercentage + sellPercentage
      : 0;

  const widthBuy = `${Math.ceil(buyPercentage + deficit)}%`;
  const widthSell = `${Math.ceil(sellPercentage)}%`;
  return isLoading ? (
    <div>
      <div className="h-12 rounded-full w-full animate-pulse bg-neutral-500" />
      <div className="flex justify-between mt-2">
        <div className="h-3 w-3 rounded-sm bg-neutral-500 animate-pulse ml-3" />
        <div className="h-3 w-3 rounded-sm bg-neutral-500 animate-pulse mr-3" />
      </div>
    </div>
  ) : (
    <div className="w-full flex flex-col">
      <div className="border border-neutral-600 rounded-full w-full h-12 flex overflow-hidden relative">
        <div className="absolute flex justify-between px-4 w-full h-full items-center rounded-full">
          <MyText variant="heading-md" color="text-neutral-700">
            {`${buyPercentage}% Buy`}
          </MyText>
          <MyText variant="heading-md" color="text-neutral-700">
            {`${sellPercentage}% Sell`}
          </MyText>
        </div>
        <div
          className={`flex bg-success-500 h-full items-center justify-start pl-4 ${
            buyPercentage === 0 ? "hidden" : ""
          }`}
          style={{ width: widthBuy }}
        />
        <div
          className={`flex bg-error-500 h-full items-center justify-end pr-4 ${
            sellPercentage === 0 ? "hidden" : ""
          }`}
          style={{ width: widthSell }}
        />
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
