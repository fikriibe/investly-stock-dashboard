import { MyFooter, MyHeader } from "@components/organisms";
import { userAccountService } from "@infra/services";
import { FC } from "react";

interface Props {
  rootName?: string;
  children: React.ReactNode;
}

const MyLayout: FC<Props> = ({ children }) => {
  userAccountService.profile.query(
    {},
    {
      staleTime: 30 * 60 * 1000,
    }
  );

  return (
    <div>
      <MyHeader />
      <main className={`mx-auto`}>{children}</main>
      <MyFooter />
    </div>
  );
};

export default MyLayout;
