import { MyText } from "@components/atoms";
import { MyChart } from "@components/molecules";
import { chartColor } from "@utils/color";
import { formatNumber } from "@utils/string";

const DUMMY_DATA = [
  { name: "Goverment", y: 50 },
  { name: "Financial", y: 25 },
  { name: "Basic Materials", y: 15 },
  { name: "Other", y: 10 },
];

const AssetBySector = () => {
  return (
    <div className="border border-neutral-600 rounded-[12px] p-4">
      <MyText variant="heading-md">By Sector</MyText>
      <div className="relative mt-6">
        <MyChart
          id="aum-by-sector-chart"
          options={{
            chart: {
              type: "pie",
              backgroundColor: "transparent",
              height: 220,
            },

            legend: {
              enabled: true,
              width: 200,
              itemStyle: {
                color: "white",
              },
              align: "right",
              layout: "vertical",
              verticalAlign: "middle",
              margin: 0,
              itemHoverStyle: {
                color: "white",
                textDecoration: "underline",
              },
            },

            tooltip: {
              valueDecimals: 2,
            },

            plotOptions: {
              pie: {
                innerSize: "65%",
                borderWidth: 0,
                dataLabels: {
                  enabled: false,
                },
                showInLegend: true,
              },
            },
            colors: chartColor,
            series: [
              {
                type: "pie",
                name: "Dummy Data",
                data: DUMMY_DATA,
              },
            ],
          }}
        />
        <div className="text-center absolute top-[90px] left-0 w-full pr-[200px] flex flex-col items-center">
          <MyText variant="heading-sm">
            {formatNumber(DUMMY_DATA[0].y).replace(/.\d\d/, "")}%
          </MyText>
          <MyText variant="paragraph-sm">
            {DUMMY_DATA[0].name.split(" ")[0] ?? "Terbesar"}
          </MyText>
        </div>
      </div>
    </div>
  );
};

export default AssetBySector;
