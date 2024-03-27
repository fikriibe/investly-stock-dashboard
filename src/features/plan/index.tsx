import { MyText, MyToggle } from "@components/atoms";
import React from "react";
import usePlanController from "./hooks/usePlanController";

const Plan = () => {
  const { isYearly, FaqContent, renderPlan, renderFAQ, onToggle } =
    usePlanController();
  return (
    <div className="w-full justify-center flex">
      <div className="w-full flex justify-center flex-col items-center max-w-[1000px]">
        <section id="plan-section">
          <div id="header-plan" className="w-full flex flex-col items-center">
            <MyText variant="heading-xxl" color="text-neutral-100">
              Unlock Full Market Potential
            </MyText>
            <MyText variant="paragraph-md" color="text-neutral-100">
              Optimize Your Investments with Precision Tools at Unmatched Value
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
                Up to 16% off
              </MyText>
            </div>
            <div
              id="plan-card"
              className="grid grid-cols-3 justify-center items-center gap-x-6"
            >
              {renderPlan}
            </div>
          </div>
        </section>
        <section
          id="faq-section"
          className="grid grid-cols-2 gap-x-6 justify-center items-center py-32"
        >
          <div className="px-12">
            <MyText
              variant="heading-xxl"
              color="text-neutral-100"
              containerStyle="mb-2"
            >
              Frequently Asked Questions
            </MyText>
            <MyText variant="paragraph-sm" color="text-neutral-400">
              These are some question that are frequently asked, if you have
              some other question, don’t hesitate to contact us
            </MyText>
          </div>
          <div className="flex flex-col gap-y-2">
            {FaqContent.map(renderFAQ)}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Plan;
