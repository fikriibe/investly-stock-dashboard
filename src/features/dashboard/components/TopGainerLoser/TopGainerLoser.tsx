import { MyText } from "@components/atoms";
import { MyEmptyList, MyTabs } from "@components/molecules";
import { StockType } from "@infra/services/stock/type";
import { TWColor } from "@type/general";
import { formatSymbolPercentage } from "@utils/string";
import { FC, useCallback } from "react";

interface Props {
  data: StockType.TopGainerLoserType.Item[];
  isLoading: boolean;
  refetch?: () => void;
}

const TopGainerLoser: FC<Props> = ({ data: response, isLoading, refetch }) => {
  const renderContent = useCallback(() => {
    if (isLoading) {
      return Array.from(Array.from({ length: 5 }, (_, index) => index)).map(
        (_item, idx) => (
          <div key={idx} className="grid grid-cols-4 w-full p-4">
            <div className="w-20 h-5 rounded-e-md bg-neutral-500 animate-pulse" />
            <div className="w-40 h-5 rounded-e-md bg-neutral-500 animate-pulse col-span-2" />
            <div className="w-20 h-5 rounded-e-md bg-neutral-500 animate-pulse" />
          </div>
        )
      );
    }
    if (!!response?.length) {
      return (
        <div className="flex flex-col w-full h-fit">
          {response.map(({ name, change_percentage, code, id }, idx) => {
            const textColor: `text-${TWColor}` =
              change_percentage > 0 ? "text-success-300" : "text-error-300";
            return (
              <div
                key={`${id}${idx}`}
                className="grid grid-cols-4 w-full p-4 border-b border-neutral-700"
              >
                <div className="flex-row flex gap-2 col-span-3">
                  <MyText color="text-primary-300">{code}</MyText>
                  <MyText>{name}</MyText>
                </div>
                <MyText containerStyle="justify-self-end" color={textColor}>
                  {formatSymbolPercentage(change_percentage)}
                </MyText>
              </div>
            );
          })}
        </div>
      );
    }
    return (
      <div className="flex justify-center items-center w-full h-[260px]">
        <MyEmptyList onRefresh={refetch} />
      </div>
    );
  }, [isLoading, refetch, response]);

  return (
    <MyTabs
      className='[&_[role="tabpanel"]]:py-0 [&_[role="tabpanel"]]:mt-[-6px]'
      data={[
        {
          title: "Top Gainers",
          children: renderContent(),
        },
        {
          title: "Top Losers",
          children: renderContent(),
        },
      ]}
    />
  );
};

export default TopGainerLoser;
