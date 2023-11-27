import { MyFooter, MyHeader } from "@components/organisms";
import React, { FC } from "react";

interface Props {
  rootName?: string;
  children: React.ReactNode;
}

const MyLayout: FC<Props> = ({ children }) => {
  return (
    <div>
      <MyHeader />
      <main className="p-6">{children}</main>
      <MyFooter />
    </div>
  );
};

export default MyLayout;
