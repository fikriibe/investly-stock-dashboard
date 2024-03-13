import { MyText } from "@components/atoms";
import MyTable, { MyTableColumn } from "@components/molecules/table";
import React, { FC, useMemo } from "react";
import {
  dummyBalanceCell,
  dummyCashFlowCell,
  dummyIncomeCell,
  dummyYears,
  periodeColumnGenerator,
  renderDummyCell,
} from "./config";
import { StockType } from "@infra/services/stock/type";
import { convertEpoch } from "@utils/dateFormat";
import { MyEmptyList } from "@components/molecules";

type ItemTable = {
  id: string;
  [key: number]: number;
};

type ChildProps = {
  data: ItemTable[];
  column: MyTableColumn<ItemTable>[];
  title: string;
  updateAt: string;
  isLoading?: boolean;
  onRefresh?: () => void;
};

type Props = {
  data?: StockType.FinancialAsset.Item[];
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
  const resolveData = useMemo(() => {
    if (!data) {
      return [];
    }
    return data.reverse();
  }, [data]);

  const incomeStatement = useMemo(() => {
    if (isLoading) {
      return renderDummyCell(dummyIncomeCell);
    }
    const metrics = Object.keys(resolveData[0]?.income_statement ?? []);
    const statement = metrics.map((metric) => {
      return resolveData.reduce((result, item) => {
        result.id = metric;
        //@ts-ignore
        result[item.year] = item.income_statement[metric] || 0;
        return result;
      }, {} as ItemTable);
    });
    return statement;
  }, [isLoading, resolveData]);

  const balanceSheet = useMemo(() => {
    if (isLoading) {
      return renderDummyCell(dummyBalanceCell);
    }
    const metrics = Object.keys(resolveData[0]?.balance_sheet ?? []);
    const statement = metrics.map((metric) => {
      return resolveData.reduce((result, item) => {
        result.id = metric;
        //@ts-ignore
        result[item.year] = item.balance_sheet[metric] || 0;
        return result;
      }, {} as ItemTable);
    });
    return statement;
  }, [isLoading, resolveData]);

  const cashFlow = useMemo(() => {
    if (isLoading) {
      return renderDummyCell(dummyCashFlowCell);
    }
    const metrics = Object.keys(resolveData[0]?.cash_flow ?? []);
    const statement = metrics.map((metric) => {
      return resolveData.reduce((result, item) => {
        result.id = metric;
        //@ts-ignore
        result[item.year] = item.cash_flow[metric] || 0;
        return result;
      }, {} as ItemTable);
    });
    return statement;
  }, [isLoading, resolveData]);

  const arrayColumn = useMemo(() => {
    return periodeColumnGenerator(
      !!resolveData.length ? resolveData.map((item) => item.year) : dummyYears
    );
  }, [resolveData]);

  return (
    <div className="border border-neutral-600 rounded-[12px] overflow-hidden p-4 mb-6">
      <MyText variant="heading-md">History Finance</MyText>
      <div className="mt-4 flex flex-col gap-4">
        <BoxTable
          data={incomeStatement}
          column={arrayColumn}
          title="Income Statement"
          updateAt={convertEpoch(updateAt)}
          isLoading={isLoading}
          onRefresh={onRefresh}
        />
        <BoxTable
          data={balanceSheet}
          column={arrayColumn}
          title="Balance Sheet"
          updateAt={convertEpoch(updateAt)}
          isLoading={isLoading}
          onRefresh={onRefresh}
        />
        <BoxTable
          data={cashFlow}
          column={arrayColumn}
          title="Cash Flow"
          updateAt={convertEpoch(updateAt)}
          isLoading={isLoading}
          onRefresh={onRefresh}
        />
      </div>
    </div>
  );
};

//#region CHILD
const BoxTable: FC<ChildProps> = ({
  data,
  column,
  title,
  updateAt,
  isLoading,
  onRefresh,
}) => {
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
};

//#endregion

export default HistoryFinance;
