import { MyText } from "@components/atoms";
import { formatNumberShort } from "@utils/string";
import React, { FC } from "react";

type SummaryAumProps = {
  //TODO: LATER CAN BE DIFF TYPE
  aum?: number;
  ytd?: number;
  total?: number;
  percentage?: number;
};

type ItemProps = {
  title: string;
  value: string;
};

const SummaryAum: FC<SummaryAumProps> = ({ aum, ytd, total, percentage }) => {
  return (
    <div className="flex flex-row gap-4">
      <Item title="AUM (IDR)" value={`Rp ${formatNumberShort(aum ?? 0)}`} />
      <Item title="YTD" value={`Rp ${formatNumberShort(ytd ?? 0)}`} />
      <Item title="Total" value={`Rp ${formatNumberShort(total ?? 0)}`} />
      <Item title="Percentage" value={`${percentage ?? 0}%`} />
    </div>
  );
};

//#region children
const Item: FC<ItemProps> = ({ title, value }) => {
  return (
    <div className="border min-w-[188px] items-center justify-between border-neutral-600 rounded-[12px] flex gap-6 px-4 py-3">
      <MyText variant="heading-xs">{title}</MyText>
      <MyText variant="paragraph-sm">{value}</MyText>
    </div>
  );
};
//#endregion

export default SummaryAum;
