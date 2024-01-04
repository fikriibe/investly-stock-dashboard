import { MyButton, MyIcon, MyText } from "@components/atoms";
import { StockType } from "@infra/services/stock/type";
import { ReactNode, memo, useCallback, useState } from "react";
import AnalysisRatingItem from "../item";
import { getTwColor } from "@utils/color";

const AnalysisRatingList = memo<{
  rightHeader?: ReactNode;
  data?: StockType.ConsensusOverview.Item[];
  isLoading?: boolean;
  isError?: boolean;
  refetch: () => void;
}>(function Component({ rightHeader, data, isLoading, isError, refetch }) {
  const [selected, setSelected] = useState("");

  const onSelect = useCallback(
    (code: string) => setSelected((prev) => (prev === code ? "" : code)),
    []
  );

  const content = () => {
    if (isLoading) {
      return (
        <div className="animate-pulse flex flex-col gap-4">
          <div className="h-[76px] w-full rounded-lg bg-neutral-200" />
          <div className="h-[76px] w-full rounded-lg bg-neutral-200" />
          <div className="h-[76px] w-full rounded-lg bg-neutral-200" />
          <div className="h-[76px] w-full rounded-lg bg-neutral-200" />
          <div className="h-[76px] w-full rounded-lg bg-neutral-200" />
          <div className="h-[76px] w-full rounded-lg bg-neutral-200" />
          <div className="h-[76px] w-full rounded-lg bg-neutral-200" />
          <div className="h-[76px] w-full rounded-lg bg-neutral-200" />
          <div className="h-[76px] w-full rounded-lg bg-neutral-200" />
          <div className="h-[76px] w-full rounded-lg bg-neutral-200" />
        </div>
      );
    }
    if (isError) {
      return (
        <div className="flex flex-col items-center gap-3 my-[60px]">
          <MyIcon name="wind" width={32} height={32} fill="white" />
          <MyText variant="paragraph-sm">
            Whoops, system hiccup! No worries, we’ll have it up ASAP. Thanks for
            your patience!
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
    return data?.map((item) => (
      <AnalysisRatingItem
        item={item}
        key={item.code}
        isSelected={selected === item.code}
        onClick={onSelect}
      />
    ));
  };

  return (
    <div className="border border-neutral-600 rounded-lg p-4 flex flex-col gap-4">
      <div className="flex justify-between items-center">
        <MyText variant="heading-md">Analyst ratings</MyText>
        {rightHeader}
      </div>
      {content()}
    </div>
  );
});

export default AnalysisRatingList;
