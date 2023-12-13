import { MyLayout } from "@components/template";
import VerifyEmail from "@features/verify-email";
import React from "react";

const Page = () => {
  return (
    <MyLayout desc="Need Verification" title="Verification">
      <VerifyEmail />
    </MyLayout>
  );
};

export default Page;
