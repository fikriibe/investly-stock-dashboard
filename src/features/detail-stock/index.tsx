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
import { useCallback, useRef } from "react";
import { toast } from "react-toastify";

const OverviewSection = dynamic(() => import("./sections/overview"));
const FinancialSection = dynamic(() => import("./sections/financial"));
const CompareSection = dynamic(() => import("./sections/compare"));

const DetailStock = () => {
  const { query } = useRouter();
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

  const copyAISumarize = useCallback(() => {
    navigator.clipboard
      .writeText("Analisis saham BBNI mengungkap beberapa poin kunci:")
      .then(() => toast.success("Copied to clipboard"))
      .catch(() => toast.error("Copy failed. Please try again."));
  }, []);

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
                <div className="bg-neutral-700 p-3 rounded-md w-[384px] max-w-[98vw] mt-2">
                  <MyText>
                    Analisis saham BBNI mengungkap beberapa poin kunci:
                  </MyText>
                  <MyText>
                    Pertumbuhan: Pendapatan dan pendapatan bersih BBNI mengalami
                    peningkatan signifikan dalam beberapa tahun terakhir.
                  </MyText>
                  <MyText>
                    How well the company Profitabilitas: Margi Laba Kotor (GPM)
                    di atas 30%, Rasio Laba Operasional (OPM) di atas 10%, dan
                    Return on Assets (ROA) melebihi 6% menunjukkan efisiensi
                    operasional dan manajemen yang baik.
                  </MyText>
                  <MyText>
                    How well the company Likuiditas: Rasio Lancar, Rasio Cepat,
                    dan Rasio Kas di atas ambang batas yang memadai menunjukkan
                    likuiditas yang kuat.
                  </MyText>
                  <MyText>
                    How well the company Kelayakan Keuangan: Rasio Hutang
                    terhadap Aset dan Rasio Hutang terhadap Ekuitas BBNI yang
                    rendah menandakan ketergantungan yang lebih sedikit pada
                    hutang dan keberlanjutan keuangan yang baik.
                  </MyText>
                  <MyText>
                    How well the company Valuasi: Rasio P/E, P/BV, dan EV/EBITDA
                    yang rendah menunjukkan potensi penilaian rendah dan saham
                    yang menarik.
                  </MyText>
                  <MyText>
                    Saham BBNI menunjukkan pertumbuhan, profitabilitas,
                    likuiditas, kelayakan keuangan, dan valuasi yang menarik.
                  </MyText>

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
                onClick={() => refAi.current?.toggle()}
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
          { title: "Compare", children: <CompareSection /> },
        ]}
      />
    </div>
  );
};

export default DetailStock;
