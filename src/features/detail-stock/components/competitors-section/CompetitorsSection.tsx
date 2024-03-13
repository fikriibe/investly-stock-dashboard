import React, { FC, useCallback, useMemo, useState } from "react";
import CompetitorsChart from "./CompetitorsChart";
import { MyButton, MyText } from "@components/atoms";
import { getTwColor } from "@utils/color";
import { StockType } from "@infra/services/stock/type";
import {
  generateCategoriesHealth,
  generateValueHealth,
} from "@features/detail-stock/sections/overview/config";
import CompetitorsEdit from "./CompetitorsEdit";
import { MyEmptyList } from "@components/molecules";

type Props = {
  code?: string;
  data?: StockType.ChartSummary.Item[];
  isLoading?: boolean;
  onRefresh?: () => void;
};

const EnumColor: Record<number, string> = {
  0: "secondary-500",
  1: "success-500",
  2: "error-500",
  3: "primary-500",
};

type OmitCode = Omit<StockType.ChartSummary.Item, "code">;
const CompetitorsSection: FC<Props> = ({
  code,
  data,
  isLoading,
  onRefresh,
}) => {
  const [showEditCompetitors, setShowEditCompetitors] =
    useState<boolean>(false);

  const onClickEdit = useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setShowEditCompetitors((prev) => !prev);
  }, []);

  const currentCompetitors = useMemo(
    () => data?.map((item) => item?.code) ?? [],
    [data]
  );

  const content = useMemo(() => {
    if (!!data?.length && !isLoading) {
      return (
        <div className="flex w-full gap-6 mt-4">
          {data?.map((item, idx) => {
            const { code, name, market_cap, ...data } = item ?? {};
            const categories = generateCategoriesHealth(data as OmitCode);
            const scoresArray = generateValueHealth(data as OmitCode);
            return (
              <CompetitorsChart
                key={idx}
                categories={categories}
                data={scoresArray}
                color={getTwColor(EnumColor[idx])}
                stock={{
                  name,
                  code,
                  market_cap,
                }}
              />
            );
          })}
        </div>
      );
    }
    if (isLoading) {
      return (
        <div className="flex w-full h-fit gap-6 mt-4">
          {Array(4)
            .fill("")
            .map((_item, idx) => (
              <div
                className="flex flex-col items-center justify-center px-4 py-10 w-full"
                key={idx}
              >
                <div className="w-[140px] h-[140px] rounded-full bg-neutral-500 animate-pulse" />
                <div className="w-40 h-6 rounded-lg bg-neutral-500 animate-pulse mt-8" />
                <div className="w-16 h-6 rounded-lg bg-neutral-500 animate-pulse mt-1" />
                <div className="w-14 h-5 rounded-lg bg-neutral-500 animate-pulse mt-1" />
              </div>
            ))}
        </div>
      );
    }
    return (
      <div className="w-full flex items-center justify-center h-[312px]">
        <MyEmptyList onRefresh={onRefresh} />
      </div>
    );
  }, [data, isLoading, onRefresh]);

  return (
    <div className="rounded-[12px] border border-neutral-600 my-4 p-4 overflow-y-visible relative">
      {showEditCompetitors && (
        <CompetitorsEdit
          code={code ?? ""}
          initialSelected={currentCompetitors}
          onClickOutSide={() => setShowEditCompetitors(false)}
        />
      )}
      <div className="flex flex-row justify-between">
        <MyText variant="heading-md">{`${code ?? "Stock"} Competitors`}</MyText>
        {!isLoading && (
          <MyButton
            type="button"
            variant="link"
            size="small"
            onClick={onClickEdit}
          >
            Edit Competitors
          </MyButton>
        )}
      </div>
      {content}
    </div>
  );
};

export default CompetitorsSection;
