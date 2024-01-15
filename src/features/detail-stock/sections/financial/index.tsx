import { MyText } from "@components/atoms";
import { MyTabs } from "@components/molecules";
import MyTable, { MyTableColumn } from "@components/molecules/table";
import { memo, useMemo, useState } from "react";
import { StockType } from "@infra/services/stock/type";
import { shortMonth } from "@utils/dateFormat";
import { FinancialAssetTableRow, financialAssetConfig } from "./config";
import FinancialSelect from "@features/detail-stock/components/select";
import { stockService } from "@infra/services";
import { useRouter } from "next/router";
import {
  SelectTypes,
  useRowSelect,
} from "@table-library/react-table-library/select";

type Periode = StockType.FinancialAsset.Request["period"];

const periodes: {
  value: Periode;
  label: string;
}[] = [
  {
    value: "annual",
    label: "Annuals",
  },
  {
    value: "quarter",
    label: "Quartal",
  },
];

const FinancialSection = () => {
  const { query } = useRouter();
  const [period, setPeriod] = useState<Periode>("annual");
  const [limit, setLimit] = useState("10");
  const { data: response } = stockService.financialAsset.query(
    {
      code: String(query.code).toUpperCase(),
      limit: Number(limit),
      period,
      sort: "desc",
    },
    { enabled: !!query.code }
  );

  const data = useMemo(() => response?.data ?? [], [response?.data]);

  const columns = useMemo<MyTableColumn[]>(() => {
    function createCell<
      T extends FinancialAssetTableRow & { [x: string]: string }
    >(selector: (item: T) => string | undefined) {
      return function renderCell(item: T) {
        return <span>{selector(item) || ""}</span>;
      };
    }

    return [
      {
        label: "Period",
        renderCell: createCell((item) => item?.period ?? ""),
        pinLeft: true,
      },
      ...data.map<MyTableColumn>(({ date, period }) => {
        return {
          label: `${shortMonth(date)}|${period}`,
          renderCell: createCell((item) => item[date]),
          align: "right",
        };
      }),
    ];
  }, [data]);

  const select = useRowSelect(
    { nodes: data },
    { onChange: ( action, state) => console.log(action, state) },
    { rowSelect: SelectTypes.MultiSelect }
  );

  return (
    <div className="border border-neutral-600 rounded-lg flex flex-col gap-4 py-4">
      <div className="flex gap-2 items-center px-4">
        <MyText>Filter:</MyText>
        <FinancialSelect
          options={periodes}
          value={period}
          onChange={setPeriod}
        />
        <FinancialSelect
          options={[10, 15, 20].map((num) => ({
            value: String(num),
            label: `${num} Years`,
          }))}
          value={limit}
          onChange={setLimit}
        />
        <FinancialSelect options={[{ value: "idr", label: "IDR" }]} />
      </div>
      <MyTabs
        data={[
          {
            title: "Income Statement",
            children: (
              <MyTable
                data={financialAssetConfig.getRowIncome(data)}
                columns={columns}
                select={select}
                theme={{
                  BaseRow: `
                  &.row-select-selected {
                    color: white
                  }
                  `,
                }}
              />
            ),
          },
          {
            title: "Balance Sheet",
            children: (
              <MyTable
                data={financialAssetConfig.getRowBalance(data)}
                columns={columns}
              />
            ),
          },
          {
            title: "Cash Flow",
            children: (
              <MyTable
                data={financialAssetConfig.getRowCashFlow(data)}
                columns={columns}
              />
            ),
          },
          {
            title: "Ratios",
            children: (
              <MyTable
                data={financialAssetConfig.getRowRatio(data)}
                columns={columns}
              />
            ),
          },
          // NOT DATA
          // {
          //   title: "Capital Structure Summary",
          //   children: <FinancialAssetCapitalTable data={data} />,
          // },
          // { title: "Segments", children: null },
        ]}
      />
    </div>
  );
};

export default memo(FinancialSection);
