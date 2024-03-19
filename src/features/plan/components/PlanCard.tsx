import { MyButton, MyIcon, MyText } from "@components/atoms";
import { UserAccountServiceType } from "@infra/services/user-account/type";
import { CUSTOMER_SUPPORT_WHATSAPP } from "@utils/contants";
import { formatNumber } from "@utils/string";
import React, { FC } from "react";

interface Props extends UserAccountServiceType.Plan.Item {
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
  code,
}) => {
  const {
    tempBenefit,
    renderBenefit,
    renderTextRecommended,
    renderPrice,
    renderButtonContent,
    onClickGoPlus,
  } = usePlanCardController();
  return (
    <div
      className={`rounded-[12px] p-6 bg-neutral-700 ${
        isRecommended &&
        "border border-primary-400 shadow-lg shadow-primary-700"
      }`}
    >
      <section id="plan-header" className="flex flex-col mb-6">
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
      </section>
      <section id="plan-price" className="flex flex-col">
        {renderPrice(isYearly, yearly_price, monthly_price, code)}
      </section>
      <section id="plan-benefit" className="my-5">
        {!!benefit?.length
          ? benefit.map(renderBenefit)
          : tempBenefit.map(renderBenefit)}
      </section>
      <MyButton
        variant={isRecommended ? "primary" : "secondary"}
        isFull
        disabled={renderButtonContent(code).disabled}
        onClick={onClickGoPlus}
      >
        {renderButtonContent(code).content}
      </MyButton>
    </div>
  );
};

//#region hooks
function usePlanCardController() {
  const tempBenefit = [
    "All Free Features",
    "Sankey Diagram",
    "Compare",
    "AI Summarize",
    "Financial History",
    "Analyst Rating",
  ];
  const renderBenefit = (item: string) => {
    return (
      <div key={item} className="flex items-center gap-2 mb-2">
        <MyIcon name="check-circle" fill="success-600" size={20} />
        <MyText variant="paragraph-sm" color="text-neutral-100">
          {item}
        </MyText>
      </div>
    );
  };

  const renderTextRecommended = (show: boolean) => {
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
  };

  const renderPriceStriked = (
    isYearly: boolean,
    yearlyPrice: number,
    monthlyPrice: number
  ) => {
    return `Rp${formatNumber(
      isYearly ? yearlyPrice + 500000 : monthlyPrice + 50000
    )}`;
  };

  const renderPrice = (
    isYearly: boolean,
    yearlyPrice: number,
    monthlyPrice: number,
    code: UserAccountServiceType.Plan.Item["code"]
  ) => {
    if (code === "FREE" || code === "ENTERPRISE") {
      return (
        <MyText variant="heading-xxl">
          {code === "FREE" ? "Free" : "Let's Chat"}
        </MyText>
      );
    }
    return (
      <div className="flex flex-col">
        <span className="flex flex-row items-end mb-1">
          <MyText variant="heading-xxl" color="text-primary-400">
            {`Rp${formatNumber(isYearly ? yearlyPrice : monthlyPrice)}`}
          </MyText>
          <MyText
            color="text-neutral-500"
            variant="paragraph-sm"
            containerStyle="ml-2"
          >{`/${isYearly ? "Year" : "Month"}`}</MyText>
        </span>
        <MyText variant="heading-xs" color="text-neutral-500">
          <span className="line-through decoration-error-500">
            {renderPriceStriked(isYearly, yearlyPrice, monthlyPrice)}
          </span>
        </MyText>
      </div>
    );
  };

  const renderButtonContent = (
    code: UserAccountServiceType.Plan.Item["code"]
  ) => {
    let content = "";
    let disabled = false;
    switch (code) {
      case "FREE":
        content = "Current";
        disabled = true;
        break;
      case "ENTERPRISE":
        content = "Contact Us";
        disabled = false;
        break;
      default:
        content = "Go Plus Now!";
        disabled = false;
        break;
    }
    return {
      content,
      disabled,
    };
  };

  const onClickGoPlus = () => {
    const content = `Halo! 👋 \n \nSaya sangat tertarik dengan solusi Enterprise yang Anda tawarkan dan saya ingin mendapatkan informasi lebih lanjut tentang fitur Portofolio Manajemen. Bisa tolong berikan saya detail lebih tentang ini? \n \nTerima kasih!`;
    const encoded = encodeURI(
      `https://web.whatsapp.com/send?phone=${CUSTOMER_SUPPORT_WHATSAPP}&text=${content}`
    );
    window.open(
      encoded,
      "targetWindow",
      "toolbar=no,location=no,status=no,menubar=no,scrollbars=yes,resizable=yes,width=780,height=550"
    );
  };

  return {
    tempBenefit,
    renderBenefit,
    renderTextRecommended,
    renderPriceStriked,
    renderPrice,
    renderButtonContent,
    onClickGoPlus,
  };
}
//#endregion

export default PlanCard;
