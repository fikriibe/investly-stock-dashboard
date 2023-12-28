import { MyText } from "@components/atoms";
import { MyChart } from "@components/molecules";
import FinancialSelect from "@features/detail-stock/components/select";
import { getTwColor } from "@utils/color";
import { formatNumber, formatNumberShort } from "@utils/string";
import Highcharts from "highcharts";
import Sankey from "highcharts/modules/sankey";
import { useEffect, useMemo, useRef, useState } from "react";

interface Data {
  label: string;
  percentage: number;
  value: number;
  income?: Data;
  expense?: Data;
}

type DataChart = [string, string, number, string];

const DUMMY: { data: Data; source: Data[] } = {
  source: [
    {
      label: "label a",
      percentage: 100,
      value: 21123244000000,
    },
  ],
  data: {
    label: "label b",
    percentage: 100,
    value: 21123244000000,
    income: {
      label: "label c",
      percentage: 30,
      value: 6336973200000,
    },
    expense: {
      label: "label d",
      percentage: 70,
      value: 14786270800000,
      income: {
        label: "label e",
        percentage: 50,
        value: 7393135400000,
      },
      expense: {
        label: "label f",
        percentage: 50,
        value: 7393135400000,
      },
    },
  },
};

const quarterList = [
  { value: "q1", label: "Q1" },
  { value: "q2", label: "Q2" },
  { value: "q3", label: "Q3" },
  { value: "q4", label: "Q4" },
];

const thisYear = new Date().getFullYear();

const RevenueChart = () => {
  const yearList = useRef(
    Array(4)
      .fill("")
      .map((_, index) => {
        const value = String(thisYear - index);
        return { value, label: value };
      })
  );
  const [mount, setMount] = useState(false);
  const [quarter, setQuarter] = useState("q1");
  const [year, setYear] = useState(yearList.current[0].value);

  const data = DUMMY;

  const options = useMemo<Highcharts.Options>(() => {
    function convertData(data: Data): DataChart[] {
      let dataResult: DataChart[] = [];
      if (data.income) {
        dataResult.push([
          data.label,
          data.income.label,
          data.income.value,
          getTwColor("success-600") || "",
        ]);
        dataResult = dataResult.concat(convertData(data.income));
      }
      if (data.expense) {
        dataResult.push([
          data.label,
          data.expense.label,
          data.expense.value,
          getTwColor("error-600") || "",
        ]);
        dataResult = dataResult.concat(convertData(data.expense));
      }
      return dataResult;
    }

    function getNodes(
      data: Data,
      isExpense = false
    ): { id: string; color: string }[] {
      let result = [
        {
          id: data.label,
          color: getTwColor(`${isExpense ? "error" : "success"}-600`) || "",
        },
      ];
      if (data.expense) {
        result = result.concat(getNodes(data.expense, true));
      }
      if (data.income) {
        result = result.concat(getNodes(data.income));
      }
      return result;
    }

    return {
      chart: {
        type: "sankey",
        backgroundColor: "transparent",
      },
      tooltip: {
        formatter: function () {
          const { name, options, sum } = this.point as Highcharts.Point & {
            sum: number;
          };
          const isPoint = !options.from;
          const label = !isPoint
            ? `<b>${options.from}</b> &#8594; <b>${options.to}</b>`
            : name;
          return `<span>Revenue</span><br />${label} : <b>Rp${formatNumber(
            isPoint ? sum : options.weight
          )}</b>`;
        },
      },
      plotOptions: {
        sankey: {
          nodePadding: 150,
          dataLabels: {
            style: {
              color: "white",
            },
            inside: false,
            nodeFormatter: function () {
              return `<span>${
                this.point.name
              }</span><br /> Rp${formatNumberShort(
                (this.point as unknown as { sum: number }).sum
              )}`;
            },
          },
        },
      },
      series: [
        {
          type: "sankey",
          keys: ["from", "to", "weight", "color"],
          data: convertData(data.data),
          nodes: getNodes(data.data),
        },
      ],
    };
  }, [data.data]);

  useEffect(() => {
    Sankey(Highcharts);
    setMount(true);
  }, []);

  return (
    <div className="border border-neutral-600 rounded-lg py-4 [&>div]:px-4">
      <div className="flex items-center border-b border-b-neutral-600 pb-3 gap-2">
        <MyText variant="heading-md" textClass="mr-auto">
          Revenue
        </MyText>
        <FinancialSelect
          options={yearList.current}
          value={year}
          onChange={setYear}
        />
        <FinancialSelect
          options={quarterList}
          value={quarter}
          onChange={setQuarter}
        />
      </div>
      {mount && (
        <MyChart
          id="revenue-sankey"
          highcharts={Highcharts}
          options={options}
        />
      )}
    </div>
  );
};

export default RevenueChart;
