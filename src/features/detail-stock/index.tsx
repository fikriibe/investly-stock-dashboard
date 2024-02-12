import { MyBreadCrumbs, MyTabs } from "@components/molecules";
import { stockService } from "@infra/services";
import dynamic from "next/dynamic";
import { useRouter } from "next/router";
import Image from "next/image";
import { MyText } from "@components/atoms";
import {
  formatNumber,
  formatNumberShort,
  formatSymbolPercentage,
} from "@utils/string";
import { shortMonth } from "@utils/dateFormat";
const OverviewSection = dynamic(() => import("./sections/overview"));
const FinancialSection = dynamic(() => import("./sections/financial"));
const CompareSection = dynamic(() => import("./sections/compare"));

const DetailStock = () => {
  const { query } = useRouter();
  const code = query?.code as string;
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

  return (
    <div className="max-w-1232 mx-auto px-4">
      <MyBreadCrumbs breadcrumbs={BREAD_CRUMBS} className="my-6" />
      {!!stock && (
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
      )}
      <MyTabs
        data={[
          { title: "Overview", children: <OverviewSection /> },
          { title: "Financials", children: <FinancialSection stock={stock} /> },
          { title: "Compare", children: <CompareSection /> },
        ]}
      />
    </div>
  );
};

export default DetailStock;
