import { MyButton, MyIcon, MyText } from "@components/atoms";
import MyTable from "@components/molecules/table/MyTable";
import { StockType } from "@infra/services/stock/type";
import { getTwColor } from "@utils/color";
import { formatNumber } from "@utils/string";
import Image from "next/image";
import { memo, useMemo } from "react";

const AnalysisRatingItem = memo<{
  item: StockType.ConsensusOverview.Item;
  isSelected: boolean;
  onClick: (code: string) => void;
}>(function Component({
  item: { logo_url, code, name, consensus, action },
  isSelected,
  onClick,
}) {
  const { assetAction, actionName, color } = useMemo(() => {
    let assetAction = action.buy;
    let actionName: keyof typeof action = "buy";
    let color: "text-success-300" | "text-error-300" = "text-success-300";
    if (action.sell.percentage > action.buy.percentage) {
      assetAction = action.buy;
      actionName = "sell";
      color = "text-error-300";
    }
    return {
      assetAction,
      actionName,
      color,
    };
  }, [action.buy, action.sell.percentage]);

  const totalAnalysis = action.buy.total + action.sell.total;

  return (
    <div className="border border-neutral-700 rounded-xl overflow-hidden">
      <div
        onClick={() => onClick(code)}
        className={`flex items-center gap-5 p-4 cursor-pointer hover:bg-neutral-700 ${
          isSelected ? "bg-neutral-700" : ""
        }`}
      >
        <div className="rounded-full overflow-hidden h-10 w-10">
          <Image
            src={logo_url}
            alt=""
            width={40}
            height={40}
            style={{ objectFit: "cover" }}
          />
        </div>
        <div className="flex-1 max-w-[40%]">
          <MyText variant="heading-md">{code}</MyText>
          <MyText
            variant="paragraph-sm"
            color="text-neutral-500"
            textClass="truncate"
          >
            {name}
          </MyText>
        </div>
        <div className="flex-1 flex flex-col items-end">
          <div
            className={`border border-neutral-600 rounded-lg h-4 w-[60px] mb-1 flex overflow-hidden ${
              actionName === "sell" ? "flex-row-reverse" : ""
            }`}
          >
            <div
              style={{ width: `${action.buy.percentage}%` }}
              className={`h-full bg-success-300`}
            />
            <div
              style={{ width: `${action.sell.percentage}%` }}
              className={` h-full bg-error-300`}
            />
          </div>
          <MyText variant="paragraph-sm">
            {assetAction.total} Analyst{" "}
            <span className="text-neutral-500">/ {totalAnalysis} Analyst</span>
          </MyText>
        </div>
        <div className="flex flex-col items-end">
          <MyText variant="heading-md" color={color}>
            {assetAction.percentage}%
          </MyText>
          <MyText variant="paragraph-sm" textClass="uppercase" color={color}>
            {actionName}
          </MyText>
        </div>
        <MyIcon
          name={!isSelected ? "chevron-down" : "chevron-up"}
          width={16}
          height={16}
          fill="white"
        />
      </div>
      <div
        style={{
          transition: "all 0.6s ease-in-out",
          maxHeight: isSelected ? 210 : 0,
        }}
        className={` overflow-hidden`}
      >
        <MyTable
          data={consensus}
          columns={[
            {
              label: "Company",
              renderCell: ({ document }) => (
                <MyButton href={document.full_path} variant="link">
                  <MyIcon
                    name="arrow-down-line"
                    width={16}
                    height={16}
                    fill={getTwColor("primary-300")}
                  />
                  {document.name_display}
                </MyButton>
              ),
            },
            {
              label: "Target Price",
              renderCell: ({ target_price }) => (
                <MyText>Rp {formatNumber(target_price)}</MyText>
              ),
              onSort: (data) =>
                data.sort((a, b) => a.target_price - b.target_price),
              align: "right",
            },
            {
              label: "Action",
              align: "right",
              renderCell: (item) => (
                <MyText
                  variant="paragraph-md"
                  textClass="uppercase"
                  color={
                    item.action === "buy"
                      ? "text-success-300"
                      : "text-error-300"
                  }
                >
                  {item.action}
                </MyText>
              ),
            },
          ]}
        />
      </div>
    </div>
  );
});

export default AnalysisRatingItem;
