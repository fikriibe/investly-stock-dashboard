import { MyText } from "@components/atoms";
import { stockService } from "@infra/services";
import { InvestlyRequestPagination } from "@type/api";
import { ReactNode, memo, useCallback, useState } from "react";
import AnalysisRatingItem from "../item";

const AnalysisRatingList = memo<
  { rightHeader?: ReactNode } & InvestlyRequestPagination
>(function Component({ rightHeader, perpage = 20, page = 1 }) {
  const [selected, setSelected] = useState("");
  const { data } = stockService.consensusOverview.query({
    perpage,
    page,
  });

  const onSelect = useCallback(
    (code: string) => setSelected((prev) => (prev === code ? "" : code)),
    []
  );

  return (
    <div className="border border-neutral-600 rounded-lg p-4 flex flex-col gap-4">
      <div className="flex justify-between items-center">
        <MyText variant="heading-md">Analyst ratings</MyText>
        {rightHeader}
      </div>
      {data?.data?.map((item) => (
        <AnalysisRatingItem
          item={item}
          key={item.code}
          isSelected={selected === item.code}
          onClick={onSelect}
        />
      ))}
    </div>
  );
});

export default AnalysisRatingList;
