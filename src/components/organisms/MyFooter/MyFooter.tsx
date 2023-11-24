import { MyText } from "@components/atoms";
import Image from "next/image";
import React from "react";

const MyFooter = () => {
  return (
    <div
      id="section_footer"
      className="px-40 py-10 bg-surface border-t border-neutral-600"
    >
      <Image
        alt="investly-logo"
        src={"/next.svg"}
        height={"62"}
        width={"62"}
        className="self-center"
      />
      <div className="flex-col mt-8">
        <MyText variant="heading-md">PT. Investasi Cerdas Bersama</MyText>
        <MyText variant="paragraph-sm" containerStyle="w-96">
          Cohive 101 Mega Kuningan Kawasan, Jl. Mega Kuningan Barat No.1,
          Jakarta, Indonesia
        </MyText>
      </div>
    </div>
  );
};

export default MyFooter;
