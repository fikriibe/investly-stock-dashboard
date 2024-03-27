import { useCallback, useMemo, useState } from "react";
import PlanCard from "../components/PlanCard";
import AccordionItem from "../components/AccordionItem";
import { MyText } from "@components/atoms";
import { userAccountService } from "@infra/services";
import { UserAccountServiceType } from "@infra/services/user-account/type";

export type FAQItem = {
  title: string;
  content: string;
};

const plans: UserAccountServiceType.Plan.Item[] = [
  {
    name: "Free",
    benefit: [
      "Top News",
      "Market Overview",
      "Top Gainers & Losers",
      "Stockpage",
    ],
    code: "FREE",
    description: "Empower Your Investment Journey – No Cost Attached",
    monthly_price: 0,
    yearly_price: 0,
  },
  {
    name: "Enterprise",
    benefit: ["All Plus Feature", "Portofolio Management"],
    code: "ENTERPRISE",
    description: "Tailor Your Invesment Tools",
    monthly_price: 0,
    yearly_price: 0,
  },
];

export default function usePlanController() {
  const [isYearly, setIsYearly] = useState<boolean>(true);
  const [activeFAQ, setActiveFAQ] = useState<number>(0);

  const { data, isLoading } = userAccountService.plan.query({});

  const listPlan = useMemo(() => {
    if (!!data?.data) {
      return plans.toSpliced(1, 0, data.data[0]);
    }
    return plans;
  }, [data]);

  const onClickFAQCard = (index: number) => {
    setActiveFAQ(index);
  };

  const FaqContent: FAQItem[] = [
    {
      title: "Metode Pembayaran Apa Saja yang Tersedia?",
      content:
        "Saat ini, untuk berlangganan Investly, kami menerima pembayaran melalui transfer bank. Kami sedang bekerja untuk menambahkan metode pembayaran lain agar lebih memudahkan Anda!",
    },
    {
      title: "Bisakah Saya Berpindah dari Langganan Bulanan ke Tahunan?",
      content:
        "Tentu saja! Anda memiliki fleksibilitas untuk beralih ke rencana tahunan kapan pun Anda siap. Ini adalah cara cerdas untuk menikmati hemat lebih dengan komitmen yang lebih panjang.",
    },
    {
      title: "Apa yang Terjadi Ketika Masa Free Trial Saya Berakhir?",
      content:
        "Setelah masa free trial Anda berakhir, akun Anda akan kembali ke rencana dasar gratis kami. Anda tetap dapat mengakses alat analisis pasar kami, namun dengan fitur yang lebih terbatas. Tentu saja, Anda selalu bisa upgrade kapan saja!",
    },
    {
      title: "Apakah Ada Biaya Tambahan Selain Harga Berlangganan?",
      content:
        "Tidak, tidak ada biaya tersembunyi di Investly. Harga yang Anda lihat adalah harga yang Anda bayar. Kami menghargai transparansi dan kepercayaan Anda!",
    },
  ];

  const onToggle = () => {
    setIsYearly((prev) => !prev);
  };

  const mapPlan = useCallback(
    ({ ...props }: UserAccountServiceType.Plan.Item, index: number) => (
      <PlanCard
        key={`${props.code}-${index}`}
        isYearly={isYearly}
        isRecommended={index === 1}
        {...props}
      />
    ),
    [isYearly]
  );

  const renderPlan = useMemo(() => {
    if (!isLoading && !!listPlan.length) {
      return listPlan.map(mapPlan);
    }
    return Array.from({ length: 3 }, (_, index) => (
      <section key={index} className="flex gap-6">
        <div className="w-[305px] h-[400px] rounded-[12px] bg-neutral-500 animate-pulse" />
      </section>
    ));
  }, [isLoading, listPlan, mapPlan]);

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
    FaqContent,
    onClickFAQCard,
    renderPlan,
    renderFAQ,
    isLoading,
  };
}
