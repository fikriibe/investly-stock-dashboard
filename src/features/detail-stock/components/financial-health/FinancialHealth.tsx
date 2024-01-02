import { MyText } from "@components/atoms";
import { MyChart, MyEmptyList } from "@components/molecules";
import React, { FC, useMemo } from "react";
import getSpiderwebChartOptions from "./config";
import { StockType } from "@infra/services/stock/type";
import { formatNumber } from "@utils/string";
import {
  generateCategoriesHealth,
  generateValueHealth,
} from "@features/detail-stock/sections/overview/config";

type Props = {
  item?: StockType.Profile.Item;
  health?: StockType.ChartSummary.Item;
  isLoading?: boolean;
  onRefresh?: () => void;
};

type OmitCode = Omit<StockType.ChartSummary.Item, "code">;

const FinancialHealth: FC<Props> = ({ item, health, isLoading, onRefresh }) => {
  const { code, name, market_cap, ...data } = health ?? {};
  const options = useMemo(() => {
    const categories = generateCategoriesHealth(data as OmitCode);
    const scoresArray = generateValueHealth(data as OmitCode);
    return getSpiderwebChartOptions({
      categories,
      series: [
        {
          name: "",
          data: scoresArray,
          type: "area",
          color: "#FFE398CC",
        },
      ],
    });
  }, [data]);

  const content = useMemo(() => {
    if (isLoading) {
      return (
        <div className="flex flex-row w-full justify-between">
          <div className="flex flex-col gap-4">
            <div className="h-4 w-40 rounded-sm bg-neutral-600 animate-pulse" />
            {Array(8)
              .fill("")
              .map((_, idx) => (
                <div
                  className="h-3 w-80 rounded-sm bg-neutral-600 animate-pulse"
                  key={idx}
                />
              ))}
          </div>
          <div className="h-36 w-36 rounded-full bg-neutral-600 animate-pulse mr-8 mt-4" />
        </div>
      );
    }
    if (!isLoading && item?.description) {
      return (
        <>
          <div className="flex flex-col gap-2 w-[60%]">
            <MyText variant="heading-md">{`${code}`} stock overview</MyText>
            <MyText variant="paragraph-md">{item?.description}</MyText>
          </div>
          <div className="w-[40%] overflow-visible">
            <MyChart id="spider-web" options={options} />
          </div>
        </>
      );
    }
    return (
      <div className="flex items-center justify-center h-[400px]">
        <MyEmptyList onRefresh={onRefresh} />;
      </div>
    );
  }, [code, isLoading, item?.description, onRefresh, options]);

  return (
    <div className="p-4 border mb-4 border-neutral-600 w-1/2 gap-4 h-fit flex rounded-[12px]">
      {content}
    </div>
  );
};

// const RewardItem = () => {
//   return (
//     <div className="flex items-center flex-row gap-2">
//       <MyIcon name="star" size={16} fill="success-300" />
//       <MyText variant="paragraph-md">
//         Earnings are forecast to grow 8.72% per year
//       </MyText>
//     </div>
//   );
// };

export default FinancialHealth;
