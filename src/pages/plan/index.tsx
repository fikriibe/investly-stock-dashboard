import { MyFooter } from "@components/organisms";
import { MyLayout } from "@components/template";
import PlanPage from "@features/plan";
import Image from "next/image";
import Link from "next/link";

const Page = () => (
  <MyLayout title="Plan" desc="Plan & Pricing">
    <div className="flex px-16 py-4 dark:bg-surface justify-between sticky top-0 items-center z-40 max-h-16">
      <Link href={"/"}>
        <Image
          alt="investly-logo"
          src={"/logo-white.webp"}
          height={"28"}
          width={"106"}
          className="self-center"
          priority
        />
      </Link>
    </div>
    <div className="min-h-[100dvh] flex flex-col [&>:first-child]:flex-1 relative">
      <PlanPage />
      <MyFooter />
    </div>
  </MyLayout>
);

export default Page;
