import { MyButton, MyIcon, MyText } from "@components/atoms";
import { MyBreadCrumbs, MyEmptyList, MyTabs } from "@components/molecules";
import Popover, { PopoverHandler } from "@components/molecules/popover";
import { stockService } from "@infra/services";
import { getTwColor } from "@utils/color";
import { shortMonth } from "@utils/dateFormat";
import {
  formatNumber,
  formatNumberShort,
  formatSymbolPercentage,
} from "@utils/string";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useRouter } from "next/router";
import { FC, useMemo, useRef, useState } from "react";
import { AiSumarizeContent } from "./components/ai-sumarize";

const OverviewSection = dynamic(() => import("./sections/overview"));
const FinancialSection = dynamic(() => import("./sections/financial"));
// const CompareSection = dynamic(() => import("./sections/compare"));

const DetailStock = () => {
  const { query } = useRouter();
  const [getSummary, setGetSummary] = useState(false);
  const code = query?.code as string;
  const refAi = useRef<PopoverHandler>(null);
  const { data: response, isLoading } = stockService.price.query(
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

  const emiten = useMemo(() => {
    if (isLoading) {
      return <LoadingEmiten />;
    }
    if (!isLoading && !stock) {
      return (
        <div className="w-full mt-4 items-center justify-center flex border border-neutral-700 rounded-lg h-[130px]">
          <MyEmptyList description="Unable to load emiten data. Please try again later." />
        </div>
      );
    }
    if (!!stock) {
      return (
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
          <section>
            <div className="flex items-stretch gap-6 mb-2">
              <InfoItem title="Last Price" withBorder>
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
              </InfoItem>
              <InfoItem
                title="Market Capital"
                withBorder
                value={`Rp ${formatNumberShort(market_cap || 0)}`}
              />
              <InfoItem title="Sector" value={sector} />
            </div>
            <MyText
              variant="paragraph-sm"
              color="text-neutral-400"
              textClass="text-right"
            >
              Last Update {shortMonth(update_at)}
            </MyText>
          </section>
        </div>
      );
    }
  }, [
    change_percentage,
    isLoading,
    market_cap,
    price,
    sector,
    stock,
    update_at,
  ]);

  return (
    <div className="max-w-1232 mx-auto px-4">
      <MyBreadCrumbs breadcrumbs={BREAD_CRUMBS} className="my-6" />
      <>
        {emiten}
        <div className="flex justify-end pt-4">
          <Popover
            ref={refAi}
            content={
              <div className="bg-neutral-700 p-3 rounded-md w-[384px] max-w-[98vw] max-h-[600px] overflow-auto mt-2">
                <AiSumarizeContent code={code} show={getSummary} />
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
              disabled={isLoading}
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

//#region CHILD COMPONENT
const InfoItem: FC<{
  title: string;
  children?: React.ReactNode;
  withBorder?: boolean;
  value?: string;
}> = ({ children, title, withBorder, value }) => {
  return (
    <>
      <div>
        <MyText variant="paragraph-sm" color="text-neutral-400">
          {title}
        </MyText>
        {children ? (
          children
        ) : (
          <MyText variant="heading-sm">{value ?? 0}</MyText>
        )}
      </div>
      {withBorder && (
        <div className="border-l border-l-neutral-600 h-6 self-center" />
      )}
    </>
  );
};

const LoadingEmiten: FC = () => {
  return (
    <div className="flex flex-wrap gap-4 items-center justify-between">
      <div className="flex items-center gap-4">
        <div className="h-[52px] w-[52px] rounded-full animate-pulse bg-neutral-500" />
        <div>
          <div className="h-7 w-56 rounded-md bg-neutral-500 animate-pulse mb-2" />
          <div className="h-5 w-10 rounded-md bg-neutral-500 animate-pulse" />
        </div>
      </div>
      <div className="justify-end flex flex-col">
        <div className="flex items-stretch gap-6 mb-2">
          <div>
            <div className="h-[18px] w-10 bg-neutral-500 animate-pulse mb-2 rounded-sm" />
            <div className="h-[18px] w-32 bg-neutral-500 animate-pulse rounded-sm" />
          </div>
          <div>
            <div className="h-[18px] w-10 bg-neutral-500 animate-pulse mb-2 rounded-sm" />
            <div className="h-[18px] w-32 bg-neutral-500 animate-pulse rounded-sm" />
          </div>
          <div>
            <div className="h-[18px] w-10 bg-neutral-500 animate-pulse mb-2 rounded-sm" />
            <div className="h-[18px] w-32 bg-neutral-500 animate-pulse rounded-sm" />
          </div>
        </div>
        <div className="h-[18px] w-32 bg-neutral-500 animate-pulse rounded-sm self-end" />
      </div>
    </div>
  );
};
//#endregion

export default DetailStock;
