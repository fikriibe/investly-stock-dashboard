import Image from "next/image";
import React from "react";

const MyHeader = () => {
  return (
    <div className="flex p-6 bg-blue-600">
      <Image
        alt="investly-logo"
        src={"/vercel.svg"}
        height={"62"}
        width={"62"}
        className="self-center"
      />
    </div>
  );
};

export default MyHeader;
