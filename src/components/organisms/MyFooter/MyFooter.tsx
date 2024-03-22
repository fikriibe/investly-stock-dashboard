import { MyIcon, MyText } from "@components/atoms";
import Image from "next/image";
import Link from "next/link";
import React from "react";

//LATER: ADD SECTION KOMINFO
const MyFooter = () => {
  return (
    <div
      id="section_footer"
      className="flex bg-surface border-y border-neutral-600 flex-col z-20"
    >
      <div className="flex flex-col px-16">
        <Image
          alt="investly-logo"
          src={"/logo-white.webp"}
          height={"28"}
          width={"106"}
          className="self-start mt-10"
        />
        <div className="grid grid-cols-4 pt-6 pb-10 gap-4 w-full">
          <div id="section_footer_1">
            <MyText variant="heading-sm" containerStyle="mb-2">
              PT. Investasi Cerdas Bersama
            </MyText>
            <MyText variant="paragraph-sm" containerStyle="w-56">
              Cohive 101 Mega Kuningan Kawasan, Jl. Mega Kuningan Barat No.1,
              Jakarta, Indonesia
            </MyText>
          </div>
          {/* <div id="section_footer_2">
            <MyText variant="heading-sm" containerStyle="mb-2">
              Get investly app
            </MyText>
            <div className="flex flex-row gap-2">
              <Image
                alt="appstore-logo"
                src={"/appstore.webp"}
                height={"32"}
                width={"110"}
                className="self-center"
              />
              <Image
                alt="googleplay-logo"
                src={"/googleplay.webp"}
                height={"32"}
                width={"110"}
                className="self-center"
              />
            </div>
          </div> */}
          <div id="section_footer_3">
            <MyText variant="heading-sm">Follow Us</MyText>
            <div className="flex-row flex gap-1 mt-2">
              <Link
                href={"https://www.instagram.com/investly.id"}
                target="_blank"
              >
                <MyIcon name="instagram" />
              </Link>
              <Link
                href={"https://www.linkedin.com/company/investlyid/"}
                target="_blank"
              >
                <MyIcon name="linkedin" />
              </Link>
            </div>
          </div>
        </div>
      </div>
      <MyText containerStyle="w-full flex justify-center items-center border-t border-neutral-700 py-8">
        @ 2024 PT Investasi Cerdas Bersama. All rights reserved
      </MyText>
    </div>
  );
};

export default MyFooter;
