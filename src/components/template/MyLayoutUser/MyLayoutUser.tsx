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
      <MyHeader />
      <main className={`mx-auto`}>{children}</main>
      <MyFooter />
    </MyLayout>
  );
};

export default MyLayoutUser;
