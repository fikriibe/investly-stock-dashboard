import { MyFooter } from "@components/organisms";
import { MyLayout } from "@components/template";
import NeedVerification from "@features/NeedVerification";
import React from "react";

const Page = () => {
  return (
    <MyLayout desc="Need Verification" title="Verification">
      <div className="min-h-[100dvh] flex flex-col [&>:first-child]:flex-1">
        <NeedVerification />
        <MyFooter />
      </div>
    </MyLayout>
  );
};

export default Page;
