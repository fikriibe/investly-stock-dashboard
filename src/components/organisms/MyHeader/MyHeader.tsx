import { MyAvatar } from "@components/atoms";
import Image from "next/image";
import React from "react";

const MyHeader = () => {
  return (
    <div className="flex px-10 py-4 dark:bg-surface justify-between sticky top-0 border-b border-neutral-600 z-40">
      <Image
        alt="investly-logo"
        src={"/logo-white.webp"}
        height={"28"}
        width={"106"}
        className="self-center"
      />
      <input
        className="bg-gray-50 dark:bg-neutral-700 border border-neutral-600 rounded-md w-1/2 px-4"
        placeholder="Search Asset"
      />
      <MyAvatar type="theme" />
    </div>
  );
};

export default MyHeader;
