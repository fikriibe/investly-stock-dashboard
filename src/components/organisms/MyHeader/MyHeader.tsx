import { MyAvatar, MyText } from "@components/atoms";
import { localTemp } from "@infra/libs/storage";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";

const MyHeader = () => {
  const [showDropdown, setShowDropdown] = useState(false);
  const { logout } = localTemp.useAuthStore();
  return (
    <div className="flex px-6 py-4 dark:bg-surface justify-between sticky top-0 border-b items-center border-neutral-600 z-40 max-h-16">
      <Link href={"/"}>
        <Image
          alt="investly-logo"
          src={"/logo-white.webp"}
          height={"28"}
          width={"106"}
          className="self-center"
        />
      </Link>
      <input
        className="bg-gray-50 dark:bg-neutral-700 border border-neutral-600 rounded-md w-1/2 h-10 px-4"
        placeholder="Search Asset"
      />
      <div className="relative">
        <MyAvatar
          type="icon"
          onClick={() => setShowDropdown((prev) => !prev)}
        />
        <div
          className={`h-fit absolute w-40 flex flex-col bg-neutral-700 shadow-2xl rounded-lg right-0 ${
            showDropdown ? "visible" : "hidden"
          }`}
        >
          <button onClick={logout}>
            <MyText containerStyle="px-4 py-4 text-left">Logout</MyText>
          </button>
        </div>
      </div>
    </div>
  );
};

export default MyHeader;
