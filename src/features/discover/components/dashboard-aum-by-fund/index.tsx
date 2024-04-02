import { MyText } from "@components/atoms";
import { MyChart } from "@components/molecules";
import { chartColor } from "@utils/color";
import { formatNumberShort } from "@utils/string";

const EXAMPLE_DATA = [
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

const AUMByFund = () => {
  return (
    <div className="border border-neutral-600 rounded-md">
      <MyText variant="heading-md" textClass="m-4">
        Top AUM By Fund
      </MyText>
      <hr className="border-neutral-600" />
      <div className="m-4">
        <MyChart
          id="top-aum-fund"
          options={{
            chart: {
              backgroundColor: "transparent",
              height: 250,
            },
            plotOptions: {
              pie: {
                innerSize: "50%",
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
                data: EXAMPLE_DATA,
              },
            ],
          }}
        />
        <ol className="flex flex-col gap-2 mt-8">
          {EXAMPLE_DATA.map((data, index) => (
            <li key={index} className="flex justify-between">
              <MyText variant="heading-xs">{data.name}</MyText>
              <MyText variant="paragraph-sm">
                Rp {formatNumberShort(data.y)}
              </MyText>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
};

export default AUMByFund;
