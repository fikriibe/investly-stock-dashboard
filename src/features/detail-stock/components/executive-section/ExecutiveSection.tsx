import { MyText } from "@components/atoms";
import { MyEmptyList } from "@components/molecules";
import { StockType } from "@infra/services/stock/type";
import React, { FC, useMemo } from "react";

type ExecutiveSectionProp = {
  leaders?: StockType.CompanyLeader.Item[];
  loadingLeader?: boolean;
  onLeaderRefresh?: () => void;
};

const ExcecutiveSection: FC<ExecutiveSectionProp> = ({
  leaders,
  loadingLeader,
  onLeaderRefresh,
}) => {
  const content = useMemo(() => {
    if (loadingLeader) {
      return Array(5)
        .fill("-")
        .map((_item, idx) => (
          <div
            key={idx}
            className="grid grid-cols-2 gap-4 p-4 border-t border-neutral-700"
          >
            <div className="h-4 bg-neutral-600 animate-pulse rounded" />
            <div className="h-4 bg-neutral-600 animate-pulse rounded" />
          </div>
        ));
    }
    if (!loadingLeader && !!leaders?.length) {
      return leaders?.map((item, idx) => <ItemList {...item} key={idx} />);
    }
    return (
      <div className="flex items-center justify-center h-[400px]">
        <MyEmptyList onRefresh={onLeaderRefresh} />;
      </div>
    );
  }, [leaders, loadingLeader, onLeaderRefresh]);
  return (
    <div className="border border-neutral-600 rounded-[12px] p-4">
      <MyText variant="heading-md">Executives</MyText>
      <div className="border border-neutral-600 rounded-[12px] mt-4">
        <MyText variant="heading-md" containerStyle="p-4">
          Corporate Leaders
        </MyText>
        <Header />
        {content}
      </div>
    </div>
  );
};

//#region CHILD COMPONENT

const Header = () => {
  return (
    <div className="grid grid-cols-2 gap-4 px-4 py-3 border-t border-neutral-700">
      <MyText variant="paragraph-sm" color="text-neutral-500">
        Position
      </MyText>
      <MyText variant="paragraph-sm" color="text-neutral-500">
        Name
      </MyText>
    </div>
  );
};

const ItemList: FC<StockType.CompanyLeader.Item> = ({ Title, Name }) => {
  return (
    <div className="grid grid-cols-2 gap-4 p-4 border-t border-neutral-700">
      <MyText color="text-neutral-400">{Title ?? "-"}</MyText>
      <MyText>{Name ?? "-"}</MyText>
    </div>
  );
};
//#endregion

export default ExcecutiveSection;
