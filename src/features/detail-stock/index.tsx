import { MyBreadCrumbs, MyTabs } from "@components/molecules";
import { stockService } from "@infra/services";
import dynamic from "next/dynamic";
import { useRouter } from "next/router";
import Image from "next/image";
import { MyButton, MyIcon, MyText } from "@components/atoms";
import {
  formatNumber,
  formatNumberShort,
  formatSymbolPercentage,
} from "@utils/string";
import { shortMonth } from "@utils/dateFormat";
import { getTwColor } from "@utils/color";
import Popover, { PopoverHandler } from "@components/molecules/popover";
import { useCallback, useRef, useState } from "react";
import { toast } from "react-toastify";
import TextTyping from "./components/text-typing";

const OverviewSection = dynamic(() => import("./sections/overview"));
const FinancialSection = dynamic(() => import("./sections/financial"));
// const CompareSection = dynamic(() => import("./sections/compare"));

const DetailStock = () => {
  const { query } = useRouter();
  const [getSummary, setGetSummary] = useState(false);
  const code = query?.code as string;
  const refAi = useRef<PopoverHandler>(null);
  const { data: response } = stockService.price.query(
    { code },
    { enabled: !!code }
  );

  const BREAD_CRUMBS = [
    {
      title: `${code?.toUpperCase()}`,
      path: "",
    },
  ];

  const { stock, update_at, price, market_cap, sector, change_percentage } =
    response?.data ?? {};

  const { data, isLoading } = stockService.financialSummary.query(
    { code },
    { enabled: !!code && getSummary }
  );
  const copyAISumarize = useCallback(() => {
    navigator.clipboard
      .writeText(data?.data.summary ?? "")
      .then(() => toast.success("Copied to clipboard"))
      .catch(() => toast.error("Copy failed. Please try again."));
  }, [data?.data.summary]);

  return (
    <div className="max-w-1232 mx-auto px-4">
      <MyBreadCrumbs breadcrumbs={BREAD_CRUMBS} className="my-6" />
      {!!stock && (
        <>
          <div className="flex flex-wrap gap-4 items-center justify-between">
            <div className="flex items-center gap-4">
              <Image
                src={stock.logo_url}
                alt={stock.code}
                width={52}
                height={52}
                className="rounded-full"
              />
              <div>
                <MyText variant="heading-lg" textClass="mb-1">
                  {stock?.name}
                </MyText>
                <MyText variant="paragraph-md" color="text-neutral-400">
                  {stock?.code}
                </MyText>
              </div>
            </div>
            <div>
              <div className="flex items-stretch gap-6 mb-2">
                <div>
                  <MyText variant="paragraph-sm" color="text-neutral-400">
                    Last Price
                  </MyText>
                  <span>
                    <MyText variant="heading-sm" textClass="inline-block">
                      Rp {formatNumber(price)}
                    </MyText>{" "}
                    <MyText
                      variant="paragraph-md"
                      textClass="inline-block"
                      color={
                        Number(change_percentage) < 0
                          ? "text-error-400"
                          : "text-success-400"
                      }
                    >
                      {formatSymbolPercentage(change_percentage)}
                    </MyText>
                  </span>
                </div>
                <div className="border-l border-l-neutral-600 h-6 self-center" />
                <div>
                  <MyText variant="paragraph-sm" color="text-neutral-400">
                    Market Capital
                  </MyText>
                  <MyText variant="heading-sm">
                    Rp {formatNumberShort(market_cap || 0)}
                  </MyText>
                </div>
                <div className="border-l border-l-neutral-600 h-6 self-center" />
                <div>
                  <MyText variant="paragraph-sm" color="text-neutral-400">
                    Sector
                  </MyText>
                  <MyText variant="heading-sm">{sector}</MyText>
                </div>
              </div>
              <MyText
                variant="paragraph-sm"
                color="text-neutral-400"
                textClass="text-right"
              >
                Last Update {shortMonth(update_at)}
              </MyText>
            </div>
          </div>
          <div className="flex justify-end pt-4">
            <Popover
              ref={refAi}
              content={
                <div className="bg-neutral-700 p-3 rounded-md w-[384px] max-w-[98vw] max-h-[600px] overflow-auto mt-2">
                  {data && <TextTyping text={data.data.summary} />}
                  {isLoading && (
                    <div className="animate-pulse">
                      <div className="h-4 w-[70%] mb-4 bg-neutral-500 rounded-sm" />
                      <div className="h-4 w-full mb-2 bg-neutral-500 rounded-sm" />
                      <div className="h-4 w-full mb-2 bg-neutral-500 rounded-sm" />
                      <div className="h-4 w-full mb-2 bg-neutral-500 rounded-sm" />
                      <div className="h-4 w-[80%] mb-2 bg-neutral-500 rounded-sm" />
                    </div>
                  )}

                  <div className="flex justify-end">
                    <MyButton
                      variant="link"
                      size="small"
                      onClick={copyAISumarize}
                    >
                      <MyIcon
                        name="copy"
                        width={12}
                        height={12}
                        fill={getTwColor("primary-300")}
                      />
                      Copy to Clipboard
                    </MyButton>
                  </div>
                </div>
              }
            >
              <MyButton
                variant="teriary"
                size="small"
                onClick={() => {
                  refAi.current?.toggle();
                  setGetSummary(true);
                }}
              >
                <MyIcon
                  name="light-bulb"
                  width={12}
                  height={12}
                  fill={getTwColor("primary-300")}
                />
                AI Summarize
              </MyButton>
            </Popover>
          </div>
        </>
      )}
      <MyTabs
        data={[
          { title: "Overview", children: <OverviewSection /> },
          { title: "Financials", children: <FinancialSection stock={stock} /> },
          // { title: "Compare", children: <CompareSection /> },
        ]}
      />
    </div>
  );
};

export default DetailStock;
