import { MyFooter, MyHeader } from "@components/organisms";
import { userAccountService } from "@infra/services";
import { FC } from "react";
import { MyLayout, MyLayoutProps } from "../MyLayout";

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
      <main className="flex flex-col min-h-[100vh]">
        <MyHeader />
        <div className="flex-1">{children}</div>
        <MyFooter />
      </main>
    </MyLayout>
  );
};

export default MyLayoutUser;
