import { MyFooter, MyHeader } from "@components/organisms";
import { userAccountService } from "@infra/services";
import { FC, useMemo } from "react";
import { MyLayout, MyLayoutProps } from "../MyLayout";
import MySidebar from "@components/organisms/MySidebar";
import { MyButton, MyIcon, MyText } from "@components/atoms";
import { getTwColor } from "@utils/color";

interface Props extends MyLayoutProps {
  rootName?: string;
}

const MyLayoutUser: FC<Props> = ({ children, rootName, ...myLayoutProps }) => {
  const { data } = userAccountService.profile.query(
    {},
    {
      staleTime: 30 * 60 * 1000,
    }
  );

  const remainingDay = useMemo(() => {
    if (!data?.data.subscription) {
      return 0;
    }
    const { plan, end_date } = data?.data.subscription;
    if (plan.code === "TRIAL_7_DAYS") {
      const now = new Date().getTime();
      const end = new Date(end_date).getTime();
      return Math.ceil((end - now) / (1000 * 60 * 60 * 24));
    }
    return 0;
  }, [data]);

  return (
    <MyLayout {...myLayoutProps}>
      <main className={`root-template ${!!remainingDay && "trial"}`}>
        {!!remainingDay && <FreeTrialFlag remainingDay={remainingDay} />}
        <MyHeader />
        <MySidebar />
        <div className="main flex flex-col">
          <div className="flex-1">
            {children}
          </div>
          <MyFooter />
        </div>
      </main>
    </MyLayout>
  );
};

const FreeTrialFlag = ({ remainingDay }: { remainingDay: number }) => {
  return (
    <div className="bg-warning-300 text-center p-2 flex items-center justify-center gap-5 trial">
      <MyText variant="paragraph-md" color="text-neutral-700">
        ⌛️ You are currently enjoying our trial version. The trial period will
        end in <b>{remainingDay} days.</b>
      </MyText>
      <MyButton variant="primary" href="/plan" size="small">
        <MyIcon
          name="unlock"
          width={12}
          height={12}
          fill={getTwColor("neutral-700")}
        />
        Unlock Now
      </MyButton>
    </div>
  );
};

export default MyLayoutUser;
