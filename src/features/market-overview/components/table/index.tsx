import { MyTabs } from "@components/molecules";
import { MyTable } from "@components/molecules/table";
import { stockService } from "@infra/services";
import { InvestlyRequestPagination } from "@type/api";
import { FC, useMemo } from "react";
import { marketOverColumn } from "./config";

interface Props {}

const MarketOverviewTable: FC<InvestlyRequestPagination> = ({
  page,
  perpage,
}) => {
  const { data: response, isLoading } = stockService.marketOverview.query({
    page,
    perpage,
  });

  const data = useMemo(() => {
    if (response?.data.length) {
      return response.data.map((item) => ({ id: item.stock.id, ...item }));
    }
    // if (isLoading) {
    //   return Array(10)
    //     .fill("")
    //     .map((_, id) => ({ id }));
    // }
    return [];
  }, [response]);

  return (
    <MyTabs
      className='[&_[role="tabpanel"]]:py-0 [&_[role="tabpanel"]]:mt-[-6px]'
      data={[
        {
          title: "OverView",
          children: (
            <MyTable
              data={data}
              columns={marketOverColumn.overview}
              isLoading={isLoading}
            />
          ),
        },
        {
          title: "Performance",
          children: (
            <MyTable
              data={data}
              columns={marketOverColumn.performance}
              isLoading={isLoading}
            />
          ),
        },
        {
          title: "Income Statement",
          children: (
            <MyTable
              data={data}
              columns={marketOverColumn.incomeStatement}
              isLoading={isLoading}
            />
          ),
        },
        {
          title: "Valuation",
          children: (
            <MyTable
              data={data}
              columns={marketOverColumn.valuation}
              isLoading={isLoading}
            />
          ),
        },
      ]}
    />
  );
};

export default MarketOverviewTable;
