import { MyButton, MyIcon, MyText } from "@components/atoms";
import { MyChart } from "@components/molecules";
import React from "react";
import getSpiderwebChartOptions from "./config";

const StockOverview = () => {
  const options = getSpiderwebChartOptions({
    categories: ["Dividend", "Value", "Future", "Past", "Health"],
    series: [
      {
        name: "",
        data: [5, 10, 15, 25, 20],
        type: "area",
        color: "#FFE398CC",
      },
    ],
  });
  return (
    <div className="p-4 border mb-4 border-neutral-600 w-1/2 h-fit flex rounded-[12px]">
      <div className="flex flex-col gap-4 w-[60%]">
        <div id="stock-overview-desc">
          <MyText variant="heading-md" containerStyle="mb-2">
            BBCA stock overview
          </MyText>
          <MyText variant="paragraph-md">
            Pasardana.id- PT Adaro Energy Tbk(IDX:JK:ADRO) mencatatkan laba
            bersih senilai USD1,218 miliar dalam sembilan bulan tahun 2023, atau
            amblas 35,9 persen dibanding periode sama tahun 2022 yang mencapai
            USD1,903 miliar.
          </MyText>
        </div>
        {/* <div id="stock-overview-rewards">
          <MyText variant="heading-md">Rewards</MyText>
          <div className="flex flex-col gap-1 mt-2">
            <RewardItem />
            <RewardItem />
            <RewardItem />
          </div>
        </div>
        <div id="stock-overview-risk">
          <MyText variant="heading-md" containerStyle="mb-2">
            Risk Analysis
          </MyText>
          <MyText variant="paragraph-md">
            No risks detected for BBCA from our risk checks.
          </MyText>
          <div className="w-fit -ml-4 mt-2">
            <MyButton variant="link" size="small" href="#" isFull={false}>
              See all Risk Analysis
            </MyButton>
          </div>
        </div> */}
      </div>
      <div className="w-[40%] overflow-visible">
        <MyChart id="spider-web" options={options} />
      </div>
    </div>
  );
};

const RewardItem = () => {
  return (
    <div className="flex items-center flex-row gap-2">
      <MyIcon name="star" size={16} fill="success-300" />
      <MyText variant="paragraph-md">
        Earnings are forecast to grow 8.72% per year
      </MyText>
    </div>
  );
};

export default StockOverview;
