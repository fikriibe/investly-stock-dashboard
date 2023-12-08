import { MyButton, MyIcon, MyText } from "@components/atoms";
import { MyBreadCrumbs, MyPagination } from "@components/molecules";
import { getTwColor } from "@utils/color";
import { useRouter } from "next/router";
import { useRef } from "react";
import dynamic from "next/dynamic";
const MarketOverviewTable = dynamic(() => import("./components/table"));

const MarketOverview = () => {
  const selectRef = useRef<HTMLSelectElement>(null);
  const { query, replace, pathname } = useRouter();
  const page = Number((query?.page as string) || 1);
  const perpage = Number((query?.perpage as string) || 10);
  // const response = stockService.marketOverview.query({ page, perpage });

  // return ( Close
  //   <div className="animate-pulse bg-white">
  //     <div className="h-10 w-10" />
  //   </div>
  // );

  return (
    <div className="max-w-6xl mx-auto mb-[60px]">
      <MyBreadCrumbs paths="market-overview" className="my-6" />
      <div className="rounded-lg border border-neutral-600 pt-4 pb-1">
        <MyText variant="heading-md" textClass="ml-4">
          Market overview
        </MyText>
        <MarketOverviewTable page={page} perpage={perpage} />
        <div className="flex flex-col items-center gap-3">
          <MyIcon name="wind" width={32} height={32} fill="white" />
          <MyText variant="paragraph-sm">
            Whoops, system hiccup! No worries, we’ll have it up ASAP. Thanks for
            your patience!
          </MyText>
          <MyButton variant="teriary">
            <MyIcon
              name="redo"
              width={16}
              height={16}
              fill={getTwColor("primary-300")}
            />
            Refresh
          </MyButton>
        </div>
      </div>
      <div className="flex items-center mt-4">
        <MyText variant="paragraph-md">Row per page</MyText>
        <select
          id="perpage"
          ref={selectRef}
          onChange={(e) =>
            replace({
              pathname,
              query: { ...query, perpage: selectRef.current?.value },
            })
          }
          className="rounded-full fs-12 bg-surface text-white py-1 pl-3 pr-7 ml-2 mr-4"
        >
          <option value={10}>10</option>
          <option value={20}>20</option>
          <option value={30}>30</option>
          <option value={50}>50</option>
        </select>
        <MyPagination totalPages={12} currentPage={1} onPageChange={() => {}} />
      </div>
    </div>
  );
};

export default MarketOverview;
