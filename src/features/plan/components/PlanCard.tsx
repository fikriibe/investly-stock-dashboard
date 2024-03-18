import { MyButton, MyIcon, MyText } from "@components/atoms";
import { formatNumber } from "@utils/string";
import React, { FC, useCallback } from "react";

//TODO: REPLACE WITH CORRECT TYPE WHEN INTEGRATION
type SubscriptionPlan = {
  code: "EXECUTIVE" | "BASIC";
  name: string;
  description: string;
  benefit: string[];
  monthly_price: number;
  yearly_price: number;
};

interface Props extends SubscriptionPlan {
  isRecommended?: boolean;
  isYearly: boolean;
}

const PlanCard: FC<Props> = ({
  isYearly,
  isRecommended,
  yearly_price,
  monthly_price,
  description,
  name,
  benefit,
}) => {
  const {
    renderBenefit,
    renderTextRecommended,
    renderPrice,
    renderPriceStriked,
  } = usePlanCardController();
  return (
    <div
      className={`rounded-[12px] p-6 bg-neutral-700 ${
        isRecommended &&
        "border border-primary-400 shadow-lg shadow-primary-700"
      }`}
    >
      <div id="plan-header" className="flex flex-col mb-6">
        {renderTextRecommended(isRecommended ?? false)}
        <MyText
          variant="heading-lg"
          color="text-neutral-100"
          containerStyle="mb-1"
        >
          {name ?? "Insert Name Here"}
        </MyText>
        <MyText variant="paragraph-sm" color="text-neutral-300">
          {description ?? "Insert Description Here"}
        </MyText>
      </div>
      <div id="plan-price" className="flex flex-col">
        <span className="flex flex-row items-end mb-2">
          <MyText variant="heading-xxl" color="text-primary-400">
            {renderPrice(isYearly, yearly_price, monthly_price)}
          </MyText>
          <MyText
            color="text-neutral-500"
            variant="paragraph-sm"
            containerStyle="ml-2"
          >{`/${isYearly ? "year" : "month"}`}</MyText>
        </span>
        <MyText variant="heading-xs" color="text-neutral-500">
          <span className="line-through decoration-error-500">
            {renderPriceStriked(isYearly, yearly_price, monthly_price)}
          </span>
        </MyText>
      </div>
      <div className="my-8">
        {!!benefit.length && benefit.map(renderBenefit)}
      </div>
      {/* TODO: ADD ONCLICK FUNCTION  */}
      <MyButton variant={isRecommended ? "primary" : "secondary"} isFull>
        Upgrade
      </MyButton>
    </div>
  );
};

function usePlanCardController() {
  const renderBenefit = useCallback((item: string) => {
    return (
      <div className="flex items-center gap-2 mb-2">
        <MyIcon name="check-circle" fill="success-600" size={20} />
        <MyText variant="paragraph-sm" color="text-neutral-100">
          {item}
        </MyText>
      </div>
    );
  }, []);

  const renderTextRecommended = useCallback((show: boolean) => {
    return show ? (
      <MyText
        variant="heading-sm"
        color="text-primary-400"
        containerStyle="mb-4"
      >
        Recommended
      </MyText>
    ) : (
      <></>
    );
  }, []);

  const renderPrice = useCallback(
    (isYearly: boolean, yearlyPrice: number, monthlyPrice: number) => {
      return `Rp${formatNumber(isYearly ? yearlyPrice : monthlyPrice)}`;
    },
    []
  );

  const renderPriceStriked = useCallback(
    (isYearly: boolean, yearlyPrice: number, monthlyPrice: number) => {
      return `Rp${formatNumber(
        isYearly ? yearlyPrice + 100000 : monthlyPrice + 100000
      )}`;
    },
    []
  );

  return {
    renderBenefit,
    renderTextRecommended,
    renderPriceStriked,
    renderPrice,
  };
}

export default PlanCard;
