import { MyButton, MyIcon, MyText } from "@components/atoms";
import { withPremiumContent } from "@components/template/premium-content";
import { MyChart } from "@components/molecules";
import FinancialSelect from "@features/detail-stock/components/select";
import { stockService } from "@infra/services";
import { StockType } from "@infra/services/stock/type";
import { getTwColor } from "@utils/color";
import { formatNumberShort } from "@utils/string";
import Highcharts from "highcharts";
import Sankey from "highcharts/modules/sankey";
import { useRouter } from "next/router";
import { useEffect, useMemo, useRef, useState } from "react";

type Data = StockType.RevenueDiagram.ItemData;
type DataChart = [string, string, number, string];
type Period = StockType.RevenueDiagram.Request["period"];
type PointSankeyChart = Highcharts.Point & {
  sum: number;
};

const quarterList: { value: Period; label: string }[] = [
  { value: "Q1", label: "Q1" },
  { value: "Q2", label: "Q2" },
  { value: "Q3", label: "Q3" },
  { value: "Q4", label: "Q4" },
  { value: "FY", label: "FY" },
];

const thisYear = new Date().getFullYear();

const RevenueChart = withPremiumContent(({ LockComponent, isPremium }) => {
  const yearList = useRef(
    Array(10)
      .fill("")
      .map((_, index) => {
        const value = String(thisYear - index - 1);
        return { value, label: value };
      })
  );
  const { query } = useRouter();
  const [period, setPeriod] = useState<Period>("FY");
  const [year, setYear] = useState(yearList.current[0].value);
  const {
    data: response,
    isLoading,
    refetch,
  } = stockService.revenueDiagram.query(
    {
      code: query?.code as string,
      period,
      year: Number(year),
    },
    { enabled: !!query?.code }
  );
  const data = response?.data;

  const options = useMemo<Highcharts.Options>(() => {
    if (!data || !data.data || !data.source) {
      return {};
    }

    return {
      chart: {
        type: "sankey",
        backgroundColor: "transparent",
      },
      tooltip: {
        formatter: function () {
          const { name, options, sum } = this.point as PointSankeyChart;
          const isPoint = !options.from;
          const label = !isPoint
            ? `<b>${options.from}</b> &#8594; <b>${options.to}</b>`
            : name;
          return `<strong>Revenue</strong><br />${label} : <b>Rp ${formatNumberShort(
            Number(isPoint ? sum : options.weight)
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
              }</span><br /> Rp ${formatNumberShort(
                (this.point as PointSankeyChart).sum
              )}`;
            },
          },
        },
      },
      series: [
        {
          type: "sankey",
          keys: ["from", "to", "weight", "color"],
          data: [
            ...data.source.map(({ label, value }) =>
              createSeriesData(label, data.data?.label ?? "", value)
            ),
            ...convertData(data.data),
          ],
          nodes: [
            ...data.source.map((item) => getNodes(item)[0]),
            ...getNodes(data.data),
          ],
        },
      ],
    };
  }, [data]);

  useEffect(() => {
    Sankey(Highcharts);
  }, []);

  const content = () => {
    if (isLoading) {
      return (
        <div className="animate-pulse h-[218px] my-2 w-[90%] mx-auto  bg-neutral-500 rounded-lg" />
      );
    }
    if (!isPremium) {
      return <LockComponent className="h-[218px]" />;
    }
    if (!data) {
      return (
        <div className="flex flex-col items-center gap-3 justify-center h-[218px] my-2">
          <MyIcon name="wind" width={32} height={32} fill="white" />
          <MyText
            variant="paragraph-sm"
            color="text-neutral-500"
            textClass="text-center w-[70%]"
          >
            Whoops, system hiccup! No worries, we’ll have it up ASAP. Thanks for
            your patience!
          </MyText>
          <MyButton variant="teriary" onClick={() => refetch()}>
            <MyIcon name="redo" width={12} height={12} />
            Refresh
          </MyButton>
        </div>
      );
    }
    return (
      <MyChart id="revenue-sankey" highcharts={Highcharts} options={options} />
    );
  };

  return (
    <div className="border border-neutral-600 rounded-lg py-4 [&>div]:px-4">
      <div className="flex items-center border-b border-b-neutral-600 pb-3 gap-2">
        <MyText variant="heading-md" textClass="mr-auto">
          Revenue
        </MyText>
        {isPremium && (
          <>
            <FinancialSelect
              options={yearList.current}
              value={year}
              onChange={setYear}
            />
            <FinancialSelect
              options={quarterList}
              value={period}
              onChange={setPeriod}
            />
          </>
        )}
      </div>
      {content()}
    </div>
  );
}, true);

//#region handler
function convertData(data: Data): DataChart[] {
  let dataResult: DataChart[] = [];
  if (data.income) {
    data.income.forEach((income) => {
      dataResult.push(createSeriesData(data.label, income.label, income.value));
      dataResult = dataResult.concat(convertData(income));
    });
  }
  if (data.expense) {
    data.expense.forEach((expense) => {
      dataResult.push(
        createSeriesData(data.label, expense.label, expense.value, true)
      );
      dataResult = dataResult.concat(convertData(expense));
    });
  }
  return dataResult;
}

function createSeriesData(
  from: string,
  to: string,
  value: number,
  isExpense: boolean = false
): [string, string, number, string] {
  return [
    from,
    to,
    value,
    getTwColor(isExpense ? "error-600" : "success-600") ?? "",
  ];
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
    data.expense.forEach((expense) => {
      result = result.concat(getNodes(expense, true));
    });
  }
  if (data.income) {
    data.income.forEach((income) => {
      result = result.concat(getNodes(income));
    });
  }
  return result;
}
//#endregion

export default RevenueChart;
