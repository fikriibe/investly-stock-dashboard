import { MyText } from "@components/atoms";
import { MyEmptyList } from "@components/molecules";
import MyTable, { MyTableColumn } from "@components/molecules/table";
import { StockType } from "@infra/services/stock/type";
import { TableNode } from "@table-library/react-table-library/types/table";
import { Typograhpy } from "@utils/contants";
import { convertEpoch } from "@utils/dateFormat";
import { FC, useMemo } from "react";
import { FinancialAssetTableRow, dummyYear, getAllRow } from "./config";
import { monetaryUnitFormat } from "@utils/string";

type ChildProps<T extends TableNode> = {
  data: T[];
  column: MyTableColumn<T>[];
  title: string;
  updateAt: string;
  isLoading?: boolean;
  onRefresh?: () => void;
};

type Props = {
  data?: StockType.FinancialV2.Item[];
  updateAt?: number;
  isLoading?: boolean;
  onRefresh?: () => void;
};

const HistoryFinance: FC<Props> = ({
  data,
  updateAt,
  isLoading,
  onRefresh,
}) => {
  const row = useMemo(() => getAllRow(data || []), [data]);

  const column = useMemo(() => {
    function createCell<T extends FinancialAssetTableRow>(
      selector: (item: T) => string | number | undefined
    ) {
      return function renderCell(item: T) {
        const cellValue = selector(item);
        return (
          <span className={`${Typograhpy["paragraph-md"]}  dark:text-white`}>
            {typeof cellValue === "number"
              ? item.formatter?.(cellValue) ?? defaultFormatter(cellValue)
              : cellValue}
          </span>
        );
      };
    }
    const _arr = data?.reverse() ?? dummyYear;
    return [
      {
        label: "Period",
        renderCell: createCell((item) => item.period),
        pinLeft: true,
        width: "200px",
      },
      ...(_arr.map<MyTableColumn>(({ date, year }) => ({
        label: year + "",
        renderCell: createCell((item) => item.data?.[date]),
      })) ?? []),
    ];
  }, [data]);

  return (
    <div className="border border-neutral-600 rounded-[12px] overflow-hidden p-4 mb-6">
      <MyText variant="heading-md">History Finance</MyText>
      <div className="mt-4 flex flex-col gap-4">
        <BoxTable
          data={row.income}
          column={column}
          title="Income Statement"
          updateAt={convertEpoch(updateAt)}
          isLoading={isLoading}
          onRefresh={onRefresh}
        />
        <BoxTable
          data={row.balance}
          column={column}
          title="Balance Sheet"
          updateAt={convertEpoch(updateAt)}
          isLoading={isLoading}
          onRefresh={onRefresh}
        />
        {/* <BoxTable
          data={cashFlow}
          column={arrayColumn}
          title="Cash Flow"
          updateAt={convertEpoch(updateAt)}
          isLoading={isLoading}
          onRefresh={onRefresh}
        /> */}
      </div>
    </div>
  );
};

//#region CHILD
function BoxTable<T extends TableNode>({
  data,
  column,
  title,
  updateAt,
  isLoading,
  onRefresh,
}: ChildProps<T>) {
  const content = useMemo(() => {
    if (!!data.length || isLoading) {
      return (
        <div className="overflow-y-auto h-[320px]">
          <MyTable data={data} columns={column} isLoading={isLoading} />
        </div>
      );
    }
    return (
      <div className="h-[320px] w-full flex items-center justify-center">
        <MyEmptyList onRefresh={onRefresh} />
      </div>
    );
  }, [column, data, isLoading, onRefresh]);

  return (
    <div className="flex flex-col w-full max-h-[400px] border border-neutral-600 rounded-[12px] overflow-hidden">
      <div className="p-4 border-b border-neutral-600">
        <MyText variant="heading-md">{title}</MyText>
        <MyText
          variant="paragraph-sm"
          color="text-neutral-500"
          containerStyle="mt-1"
        >
          Last update {`${updateAt}`}
        </MyText>
      </div>
      {content}
    </div>
  );
}

function defaultFormatter(val: number): string {
  return monetaryUnitFormat(val, "million", "Rp", true);
}

//#endregion

export default HistoryFinance;
