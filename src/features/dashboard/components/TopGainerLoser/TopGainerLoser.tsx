import { MyText } from "@components/atoms";
import { MyEmptyList, MyTabs } from "@components/molecules";
import { StockType } from "@infra/services/stock/type";
import { getColorForValue } from "@utils/color";
import { formatSymbolPercentage } from "@utils/string";
import Link from "next/link";
import { FC, useCallback } from "react";

interface Props {
  data?: StockType.TopGainerLoser.Response["data"];
  isLoading: boolean;
  refetch?: () => void;
  onChangeTab?: (value: StockType.TopGainerLoser.Request) => void;
}

const TopGainerLoser: FC<Props> = ({
  data: response,
  isLoading,
  refetch,
  onChangeTab,
}) => {
  const onTabChange = useCallback(
    (tab: number) => {
      if (tab === 0) {
        onChangeTab?.("top-gainer");
      } else {
        onChangeTab?.("top-loser");
      }
    },
    [onChangeTab]
  );

  const renderContent = useCallback(() => {
    if (isLoading) {
      return Array.from(Array.from({ length: 10 }, (_, index) => index)).map(
        (_item, idx) => (
          <div
            key={idx}
            className="flex flex-row w-full p-4 gap-2 animate-pulse"
          >
            <div className="w-10 h-6 rounded-md bg-neutral-500" />
            <div className="flex flex-row justify-between w-full">
              <div className="w-40 h-6 rounded-md bg-neutral-500 col-span-2" />
              <div className="w-20 h-6 rounded-md bg-neutral-500" />
            </div>
          </div>
        )
      );
    }

    if (!!response?.length) {
      return (
        <div className="flex flex-col w-full h-fit">
          {response.map(({ name, change_percentage, code }, idx) => {
            const textColor = getColorForValue(change_percentage);
            return (
              <div
                key={`${code}${idx}`}
                className="grid grid-cols-4 w-full p-4 border-b border-neutral-700"
              >
                <div className="flex-row flex gap-2 col-span-3">
                  <Link
                    href={`/stock/${code}`}
                    className="dark:text-primary-300"
                  >
                    {code}
                  </Link>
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
    <div className="border border-neutral-600 rounded-lg">
      <MyText
        variant="heading-md"
        color="text-neutral-100"
        containerStyle="px-4 pt-4 mb-1"
      >
        Top gainers & losers
      </MyText>
      <MyTabs
        className='[&_[role="tabpanel"]]:py-0 [&_[role="tabpanel"]]:mt-[-6px]'
        onActiveTabChange={onTabChange}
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
    </div>
  );
};

export default TopGainerLoser;
