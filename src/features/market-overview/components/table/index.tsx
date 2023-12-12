import { MyButton, MyIcon, MyText } from "@components/atoms";
import { MyTabs } from "@components/molecules";
import { MyTable } from "@components/molecules/table";
import { MyTableColumn } from "@components/molecules/table/config";
import { StockType } from "@infra/services/stock/type";
import { getTwColor } from "@utils/color";
import { FC, useCallback, useMemo } from "react";
import { MarketOverviewItem, marketOverColumn } from "./config";

interface Props {
  data: StockType.MarketOverview.Item[];
  isLoading: boolean;
  isError: boolean;
  refetch: () => void;
}

const MarketOverviewTable: FC<Props> = ({
  data: response,
  isLoading,
  isError,
  refetch,
}) => {
  const data = useMemo(() => {
    if (isLoading) {
      return Array(10)
        .fill("")
        .map((_, id) => ({ id } as unknown as MarketOverviewItem));
    }
    if (response.length) {
      return response.map((item) => ({ id: item.stock.id, ...item }));
    }
    return [];
  }, [isLoading, response]);

  const renderTable = useCallback(
    (column: MyTableColumn<MarketOverviewItem>[]) => {
      if (isError) {
        return (
          <div className="flex flex-col items-center gap-3 my-[60px]">
            <MyIcon name="wind" width={32} height={32} fill="white" />
            <MyText variant="paragraph-sm">
              Whoops, system hiccup! No worries, we’ll have it up ASAP. Thanks
              for your patience!
            </MyText>
            <MyButton variant="teriary" onClick={() => refetch()}>
              <MyIcon
                name="redo"
                width={16}
                height={16}
                fill={getTwColor("primary-300")}
              />
              Refresh
            </MyButton>
          </div>
        );
      }
      return <MyTable data={data} columns={column} isLoading={isLoading} />;
    },
    [data, isError, isLoading, refetch]
  );

  return (
    <MyTabs
      className='[&_[role="tabpanel"]]:py-0 [&_[role="tabpanel"]]:mt-[-6px]'
      data={[
        {
          title: "OverView",
          children: renderTable(marketOverColumn.overview),
        },
        {
          title: "Performance",
          children: renderTable(marketOverColumn.performance),
        },
        {
          title: "Income Statement",
          children: renderTable(marketOverColumn.incomeStatement),
        },
        {
          title: "Valuation",
          children: renderTable(marketOverColumn.valuation),
        },
      ]}
    />
  );
};

export default MarketOverviewTable;
