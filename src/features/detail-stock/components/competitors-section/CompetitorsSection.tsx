import React, { FC } from "react";
import CompetitorsChart from "./CompetitorsChart";
import { MyText } from "@components/atoms";
import { getTwColor } from "@utils/color";
import { StockType } from "@infra/services/stock/type";
import {
  generateCategoriesHealth,
  generateValueHealth,
} from "@features/detail-stock/sections/overview/config";

type Props = {
  title?: string;
  data?: StockType.ChartSummary.Item[];
};

const EnumColor: Record<number, string> = {
  0: "secondary-500",
  1: "success-500",
  2: "error-500",
  3: "primary-500",
};

type OmitCode = Omit<StockType.ChartSummary.Item, "code">;
const CompetitorsSection: FC<Props> = ({ title, data }) => {
  return (
    <div className="rounded-[12px] border border-neutral-600 my-4 p-4 overflow-x-auto">
      <MyText variant="heading-md">{`${title ?? "Stock"} Competitors`}</MyText>
      <div className="flex w-full gap-6 mt-4">
        {data?.map((item, idx) => {
          const { code, name, market_cap, ...data } = item;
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
    </div>
  );
};

export default CompetitorsSection;
