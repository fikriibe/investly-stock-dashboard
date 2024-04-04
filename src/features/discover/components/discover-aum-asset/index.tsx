import { MyText } from "@components/atoms";
import { MyChart } from "@components/molecules";
import { chartColor } from "@utils/color";
import { formatNumber, formatNumberShort } from "@utils/string";
import { memo, useMemo } from "react";

type DiscoverAUMAssetSeriesItem = {
  name: string;
  y: number;
};

type Props = {
  data?: DiscoverAUMAssetSeriesItem[];
};

const EXAMPLE_DATA: DiscoverAUMAssetSeriesItem[] = [
  {
    name: "Equity",
    y: 171560000,
  },
  {
    name: "Pasar Uang",
    y: 143990000,
  },
  {
    name: "Obligasi",
    y: 138930000,
  },
];

const DiscoverAUMAsset = memo<Props>(function Component({
  data = EXAMPLE_DATA,
}) {
  const { topAUM, percentage } = useMemo(() => {
    const topAUM = EXAMPLE_DATA.sort((a, b) => b.y - a.y)[0];
    return {
      topAUM,
      percentage:
        (topAUM.y / EXAMPLE_DATA.reduce((acc, curr) => acc + curr.y, 0)) * 100,
    };
  }, []);

  return (
    <div className="relative">
      <MyChart
        id="top-aum-fund"
        options={{
          chart: {
            backgroundColor: "transparent",
            height: 250,
          },
          plotOptions: {
            pie: {
              innerSize: "60%",
              borderWidth: 0,
              dataLabels: {
                enabled: false,
              },
              showInLegend: true,
            },
          },
          legend: {
            enabled: true,
            itemStyle: {
              color: "white",
            },
          },
          tooltip: {
            formatter: function () {
              return `<b>${this.point.name}</b>: Rp ${formatNumberShort(
                this.y || 0
              )}`;
            },
          },
          colors: chartColor,
          series: [
            {
              name: "AUM",
              type: "pie",
              data: data,
            },
          ],
        }}
      />
      <div className="text-center absolute top-[84px] left-0 w-full flex flex-col items-center">
        <MyText variant="heading-sm">{formatNumber(percentage)}%</MyText>
        <MyText variant="paragraph-sm">{topAUM.name}</MyText>
      </div>
    </div>
  );
});

export default DiscoverAUMAsset;
