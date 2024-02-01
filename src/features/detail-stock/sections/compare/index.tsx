import { MySearchInput } from "@components/molecules";
import EmitenTags from "@features/detail-stock/components/emiten-tags";
import React from "react";
import { chartColor } from "@utils/color";
import useCompare from "@features/detail-stock/hooks/useCompare";
import { MyText } from "@components/atoms";
import ComparePriceChart from "@features/detail-stock/components/compare-price-chart";
import { useRouter } from "next/router";

const CompareSection = () => {
  const { query } = useRouter();
  const { emiten, price, timeFilter, onClickEmitenTags, onChangeTimeFilter } =
    useCompare({
      code: query.code,
    });

  return (
    <div>
      <MySearchInput
        size="small"
        placeholder="Search emiten"
        className="w-[400px]"
      />
      <div id="selected-emiten-list" className="flex flex-row gap-2 mt-3 mb-6">
        {emiten.map(({ id, code, name }, idx) => (
          <EmitenTags
            key={id}
            code={code}
            name={name}
            color={chartColor[idx]}
            onClick={onClickEmitenTags}
          />
        ))}
      </div>
      <div className="border border-neutral-600 rounded-[12px] h-fit">
        <div className="p-4">
          <MyText variant="heading-md">Price Performance History</MyText>
        </div>
        <ComparePriceChart
          data={price}
          timeFrame={timeFilter}
          onPressFilter={onChangeTimeFilter}
        />
      </div>
    </div>
  );
};

export default CompareSection;
