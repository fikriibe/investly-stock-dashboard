import { MyFooter, MyHeader } from "@components/organisms";
import { userAccountService } from "@infra/services";
import { FC } from "react";
import { MyLayout, MyLayoutProps } from "../MyLayout";
import MySidebar from "@components/organisms/MySidebar";

interface Props extends MyLayoutProps {
  rootName?: string;
}

const MyLayoutUser: FC<Props> = ({ children, rootName, ...myLayoutProps }) => {
  userAccountService.profile.query(
    {},
    {
      staleTime: 30 * 60 * 1000,
    }
  );

  return (
    <MyLayout {...myLayoutProps}>
      <main className="flex min-h-[100vh]">
        <MySidebar />
        <div className="flex-1">
          <MyHeader />
          <div className="flex-1">{children}</div>
          <MyFooter />
        </div>
      </main>
    </MyLayout>
  );
};

export default MyLayoutUser;
