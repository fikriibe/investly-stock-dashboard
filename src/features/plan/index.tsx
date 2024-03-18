import { MyText, MyToggle } from "@components/atoms";
import React from "react";
import usePlanController from "./hooks/usePlanController";

const Plan = () => {
  const {
    isYearly,
    FAQContent,
    renderPlan,
    renderFAQ,
    onToggle,
    dummyRespPlan,
  } = usePlanController();
  return (
    <div className="w-full flex justify-center flex-col items-center">
      <span id="plan-section">
        <div id="header-plan" className="w-full flex flex-col items-center">
          <MyText variant="heading-xxl" color="text-neutral-100">
            Transparent Simple Pricing
          </MyText>
          <MyText variant="paragraph-md" color="text-neutral-100">
            Try for free for 10 days. Set up payment for later. Cancel Anytime
          </MyText>
          <div id="toggle-plan" className="flex gap-3 mt-6 mb-10 relative">
            <MyText
              color={!isYearly ? "text-primary-300" : "text-neutral-500"}
              variant="heading-sm"
            >
              Montly
            </MyText>
            <MyToggle checked={isYearly} onChange={onToggle} />
            <MyText
              color={isYearly ? "text-primary-300" : "text-neutral-500"}
              variant="heading-sm"
            >
              Yearly
            </MyText>
            <MyText
              variant="heading-sm"
              color="text-success-500"
              containerStyle={`absolute -right-24 ${!isYearly && "hidden"}`}
            >
              Up to 30% off
            </MyText>
          </div>
          <div
            id="plan-card"
            className="w-[90%] grid grid-cols-3 justify-center items-center  gap-x-6"
          >
            {dummyRespPlan.map(renderPlan)}
          </div>
        </div>
      </span>
      <div
        id="faq-section"
        className="w-[50%] grid grid-cols-2 gap-x-6 justify-center items-center py-20"
      >
        <div className="p-16">
          <MyText
            variant="heading-xxl"
            color="text-neutral-100"
            containerStyle="mb-2"
          >
            Frequently Asked Questions
          </MyText>
          <MyText variant="paragraph-sm" color="text-neutral-400">
            These are some question that are frequently asked, if you have some
            other question, don’t hesitate to contact us
          </MyText>
        </div>
        <div className="flex flex-col gap-y-2">{FAQContent.map(renderFAQ)}</div>
      </div>
    </div>
  );
};

export default Plan;
