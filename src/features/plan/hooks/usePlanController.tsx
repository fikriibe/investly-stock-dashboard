import { useCallback, useState } from "react";
import PlanCard from "../components/PlanCard";
import AccordionItem from "../components/AccordionItem";
import { MyText } from "@components/atoms";

//TODO: REPLACE WITH CORRECT TYPE WHEN INTEGRATION
export type SubscriptionPlan = {
  code: "EXECUTIVE" | "BASIC";
  name: string;
  description: string;
  benefit: string[];
  monthly_price: number;
  yearly_price: number;
};

export type FAQItem = {
  title: string;
  content: string;
};

export default function usePlanController() {
  const [isYearly, setIsYearly] = useState<boolean>(true);
  const [activeFAQ, setActiveFAQ] = useState<number>(0);

  const onClickFAQCard = (index: number) => {
    setActiveFAQ(index);
  };
  //TODO: REPLACE WITH ACTUALDATA
  const dummyRespPlan: SubscriptionPlan[] = [
    {
      code: "EXECUTIVE",
      benefit: [
        "Get access to all features",
        "Get access to all features",
        "Get access to all features",
        "Get access to all features",
        "Get access to all features",
      ],
      description: "Perfect for professional investment analysist or business",
      name: "Executive",
      monthly_price: 350000,
      yearly_price: 250000,
    },
    {
      code: "EXECUTIVE",
      benefit: [
        "Get access to all features",
        "Get access to all features",
        "Get access to all features",
        "Get access to all features",
        "Get access to all features",
      ],
      description: "Perfect for professional investment analysist or business",
      name: "Executive",
      monthly_price: 350000,
      yearly_price: 250000,
    },
    {
      code: "EXECUTIVE",
      benefit: [
        "Get access to all features",
        "Get access to all features",
        "Get access to all features",
        "Get access to all features",
        "Get access to all features",
      ],
      description: "Perfect for professional investment analysist or business",
      name: "Executive",
      monthly_price: 350000,
      yearly_price: 250000,
    },
  ];

  const FAQContent: FAQItem[] = [
    {
      title: "Lorem ipsum dolor sit amet",
      content:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis sollicitudin porta nisl. Aliquam laoreet in dolor ut lacinia. Fusce purus elit, cursus ac diam sit amet, porta venenatis",
    },
    {
      title: "Lorem ipsum dolor sit amet",
      content:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis sollicitudin porta nisl. Aliquam laoreet in dolor ut lacinia. Fusce purus elit, cursus ac diam sit amet, porta venenatis",
    },
    {
      title: "Lorem ipsum dolor sit amet",
      content:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis sollicitudin porta nisl. Aliquam laoreet in dolor ut lacinia. Fusce purus elit, cursus ac diam sit amet, porta venenatis",
    },
    {
      title: "Lorem ipsum dolor sit amet",
      content:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis sollicitudin porta nisl. Aliquam laoreet in dolor ut lacinia. Fusce purus elit, cursus ac diam sit amet, porta venenatis",
    },
  ];

  const onToggle = () => {
    setIsYearly((prev) => !prev);
  };

  const renderPlan = ({ ...props }: SubscriptionPlan, index: number) => (
    <PlanCard
      key={props.code}
      isYearly={isYearly}
      isRecommended={index === 1}
      {...props}
    />
  );

  const renderFAQ = useCallback(
    ({ title, content }: FAQItem, index: number) => (
      <AccordionItem
        isActive={index === activeFAQ}
        title={title}
        key={`${title}-${index}`}
        index={index}
        onClick={onClickFAQCard}
      >
        <MyText textClass="text-left">{content}</MyText>
      </AccordionItem>
    ),
    [activeFAQ]
  );

  return {
    isYearly,
    onToggle,
    dummyRespPlan,
    FAQContent,
    onClickFAQCard,
    renderPlan,
    renderFAQ,
  };
}
