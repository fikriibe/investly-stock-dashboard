import { MyFilter } from "@components/atoms";
import React, { useState } from "react";
import dynamic from "next/dynamic";

const AssetPerformance = dynamic(
  () => import("@features/discover/components/asset-performance")
);

type ContentOption = "equity" | "fixed-income";

const DiscoverAssetClass = () => {
  const [selected, setSelected] = useState<ContentOption>("equity");

  return (
    <div>
      <div className="flex flex-row gap-2">
        <MyFilter
          active={selected === "equity"}
          onClick={() => setSelected("equity")}
        >
          Equity
        </MyFilter>
        <MyFilter
          active={selected === "fixed-income"}
          onClick={() => setSelected("fixed-income")}
        >
          Fixed Income
        </MyFilter>
      </div>
      <div className="my-6">
        <AssetPerformance />
      </div>
    </div>
  );
};

export default DiscoverAssetClass;
