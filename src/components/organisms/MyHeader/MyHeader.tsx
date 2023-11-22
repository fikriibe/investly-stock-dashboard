import Image from "next/image";
import React from "react";

const MyHeader = () => {
  return (
    <div className="flex px-10 py-4 bg-blue-500 justify-between sticky top-0">
      <div className="flex gap-6">
        <Image
          alt="investly-logo"
          src={"/next.svg"}
          height={"62"}
          width={"62"}
          className="self-center"
        />
        <input
          className="bg-gray-50 rounded-md w-72 px-4"
          placeholder="Search Asset"
        />
      </div>
      <div className="bg-gray-100 rounded-full h-10 w-10" />
    </div>
  );
};

export default MyHeader;
