import { MyLayoutUser } from "@components/template";
import VerifyEmail from "@features/verify-email";
import React from "react";

const Page = () => {
  return (
    <MyLayoutUser desc="Need Verification" title="Verification">
      <VerifyEmail />
    </MyLayoutUser>
  );
};

export default Page;
