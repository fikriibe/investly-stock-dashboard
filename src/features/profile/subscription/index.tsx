import { MyButton, MyIcon, MyText } from "@components/atoms";
import { userAccountService } from "@infra/services";
import { formatNumber } from "@utils/string";
import { useMemo, useState } from "react";
import ProfileContainer from "../container";
import Image from "next/image";
import { shortMonth } from "@utils/dateFormat";
import { getTwColor } from "@utils/color";
import { UserAccountServiceType } from "@infra/services/user-account/type";

type HistoryResponse = {
  //TODO: CHANGE DUMMY TYPE
  amountPaid: number;
  status: "Paid" | "Pending" | "Failed";
  date: string;
};

type AccodionProps = {
  title?: string;
  dateContent: string;
  withImage?: boolean;
  withAccordion?: boolean;
  show?: boolean;
  onSee?: () => void;
  children?: React.ReactNode;
  headerTitle?: string;
  buttonLabel?: string;
};

type HistoryProps = {
  //TODO: CHANGE DUMMY TYPE
  history: HistoryResponse[];
};

const Subscription = () => {
  const { data } = userAccountService.profile.query({});
  const [showPlan, setShowPlan] = useState<boolean>(false);
  const [showBilling, setShowBilling] = useState<boolean>(false);
  const profile = useMemo(() => {
    if (!data) {
      return null;
    }
    return {
      name: data.data.name,
      email: data.data.email,
    };
  }, [data]);

  const sub = data?.data.subscription;

  const dummyHistory: HistoryResponse[] = [
    {
      amountPaid: 200000,
      date: "2022-01-01",
      status: "Paid",
    },
    {
      amountPaid: 200000,
      date: "2022-01-01",
      status: "Paid",
    },
  ];

  const onSeePlan = () => {
    setShowPlan((prev) => !prev);
  };

  const onSeeBilling = () => {
    setShowBilling((prev) => !prev);
  };

  const displayPrice = useMemo(() => {
    if (!sub) {
      return null;
    }
    const isYear = sub.period === "YEARLY";
    return {
      label: isYear ? "Yearly Subscription" : "Monthly Subscription",
      price: formatNumber(
        isYear ? sub.plan.yearly_price : sub.plan.monthly_price
      ).replace(/\.\d{2}/, ""),
    };
  }, [sub]);

  return (
    <ProfileContainer active={1}>
      {sub ? (
        <div className="w-full max-w-[600px]">
          <Accordion
            headerTitle="CURRENT ACCOUNT"
            title={profile?.name}
            dateContent={profile?.email ?? ""}
          />
          <Accordion
            headerTitle="YOUR PLAN"
            title={displayPrice?.label}
            dateContent={`Valid until ${shortMonth(sub?.end_date)}`}
            withAccordion
            withImage
            show={showPlan}
            onSee={onSeePlan}
            buttonLabel="See Plan"
          >
            <Plan sub={sub} />
          </Accordion>
          <Accordion
            headerTitle="BILLING"
            title={displayPrice?.label}
            dateContent={`Next billing ${shortMonth(sub?.end_date)}`}
            withAccordion
            buttonLabel="Billing History"
            show={showBilling}
            onSee={onSeeBilling}
          >
            <History history={dummyHistory} />
          </Accordion>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-3 py-11 w-full max-w-[604px] border border-neutral-700 rounded-md mt-4">
          <MyIcon name="wind" width={32} height={32} fill="white" />
          <MyText
            variant="paragraph-sm"
            color="text-neutral-500"
            textClass="text-center"
          >
            Whoops, you don’t have any subsription yet!.
            <br /> Thanks for your patience!
          </MyText>
          <MyButton size="small" href="/plan">
            See Our Plan
          </MyButton>
        </div>
      )}
    </ProfileContainer>
  );
};

//#region CHILD COMPONENT

const Accordion: React.FC<AccodionProps> = ({
  title,
  dateContent,
  children,
  withAccordion,
  withImage,
  show,
  onSee,
  headerTitle,
  buttonLabel,
}) => {
  return (
    <>
      <MyText
        variant="label-sm"
        color="text-neutral-500"
        containerStyle="pb-3 border-b border-neutral-700 mb-4"
      >
        {headerTitle}
      </MyText>
      <section
        className={`border border-neutral-700 rounded-xl mb-8 flex flex-col`}
      >
        <div className="flex items-center justify-between w-full p-4">
          <div className="flex items-center flex-row">
            {withImage && (
              <Image
                alt="investly-logo"
                src="/logo-plan.svg"
                width={32}
                height={32}
                className="mr-4"
              />
            )}
            <div>
              <MyText
                variant="heading-sm"
                color="text-neutral-100"
                containerStyle="mb-1"
              >
                {title}
              </MyText>
              <MyText variant="paragraph-md" color="text-neutral-500">
                {dateContent}
              </MyText>
            </div>
          </div>
          {withAccordion && (
            <button
              type="button"
              onClick={onSee}
              className="flex items-center gap-1"
            >
              <MyText variant="button-xs" color="text-primary-300">
                {buttonLabel ?? "See Details"}
              </MyText>
              <MyIcon
                name={show ? "chevron-up" : "chevron-down"}
                size={12}
                fill={getTwColor("primary-300")}
              />
            </button>
          )}
        </div>
        {show && children}
      </section>
    </>
  );
};

const Plan = ({
  sub,
  onPressButton,
}: {
  sub: UserAccountServiceType.Profile.Subscription;
  onPressButton?: () => void;
}) => {
  return (
    <section className="border-t border-neutral-700 p-4">
      <MyText
        variant="heading-sm"
        color="text-neutral-100"
        containerStyle="mb-2"
      >
        Plan includes
      </MyText>
      {sub?.plan?.benefit?.map((item, index) => (
        <div key={index} className="flex items-center gap-1 mb-2">
          <MyIcon
            name="check"
            width={16}
            height={16}
            fill={getTwColor("success-600")}
          />
          <MyText variant="paragraph-sm" color="text-neutral-100">
            {item}
          </MyText>
        </div>
      ))}
      <div className="flex justify-end">
        <MyButton size="small" onClick={onPressButton} color="error">
          Cancel Premium
        </MyButton>
      </div>
    </section>
  );
};

const History: React.FC<HistoryProps> = ({ history }) => {
  return (
    <section>
      {history.map(({ amountPaid, date, status }, index) => (
        <div
          key={index}
          className="flex flex-col p-4 border-t border-neutral-700"
        >
          <MyText color="text-neutral-100" variant="heading-xs">
            {`Rp${formatNumber(amountPaid)}` ?? "-"}
          </MyText>
          <div className="flex gap-1 items-center mt-2 mb-3">
            <MyIcon name="check" size={12} fill="success-600" />
            <MyText color="text-neutral-500" variant="paragraph-sm">
              {status ?? "-"}
            </MyText>
          </div>
          <div>
            <MyText variant="paragraph-sm" color="text-neutral-500">
              Date
            </MyText>
            <MyText variant="paragraph-sm" color="text-neutral-100">
              {date ?? "-"}
            </MyText>
          </div>
        </div>
      ))}
    </section>
  );
};
//#endregion

export default Subscription;
