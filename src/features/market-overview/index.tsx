import { MyText } from "@components/atoms";
import {
  MyBreadCrumbs,
  MyPagination,
  MyTable,
  MyTabs,
} from "@components/molecules";
import { marketOverColumn, data } from "src/pages/market-overview/config";

const MarketOverview = () => {
  return (
    <div className="max-w-6xl mx-auto mb-[60px]">
      <MyBreadCrumbs paths="market-overview" className="my-6" />
      <div className="rounded-lg border border-neutral-600 pt-4 pb-1">
        <MyText variant="heading-md" textClass="ml-4">
          Market overview
        </MyText>
        <MyTabs
          className='[&_[role="tabpanel"]]:py-0 [&_[role="tabpanel"]]:mt-[-6px]'
          data={[
            {
              title: "OverView",
              children: (
                <MyTable
                  data={data}
                  sorting={() => {}}
                  columns={marketOverColumn.overview}
                />
              ),
            },
            {
              title: "Performance",
              children: (
                <MyTable
                  data={data}
                  sorting={() => {}}
                  columns={marketOverColumn.performance}
                />
              ),
            },
            {
              title: "Income Statement",
              children: (
                <MyTable
                  data={data}
                  sorting={() => {}}
                  columns={marketOverColumn.incomeStatement}
                />
              ),
            },
            {
              title: "Valuation",
              children: (
                <MyTable
                  data={data}
                  sorting={() => {}}
                  columns={marketOverColumn.valuation}
                />
              ),
            },
          ]}
        />
      </div>
      <div className="flex items-center mt-4">
        <MyText variant="paragraph-md">Row per page</MyText>
        <select
          id="perpage"
          className="rounded-full fs-12 bg-surface text-white py-1 pl-3 pr-7 ml-2 mr-4"
        >
          <option>10</option>
          <option>20</option>
          <option>30</option>
          <option>40</option>
          <option>50</option>
        </select>
        <MyPagination totalPages={12} currentPage={1} onPageChange={() => {}} />
      </div>
    </div>
  );
};

export default MarketOverview;
