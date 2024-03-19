import { MyEmptyStateLock } from "@components/molecules";
import { userAccountService } from "@infra/services";
import { FC } from "react";

type Props = {
  LockComponent: FC<{ className?: string }>;
  isPremium: boolean;
};

export function withPremiumContent<P extends {}>(
  WrapperComponent: FC<P & Props>,
  handleInternal = false,
  className?: string
) {
  return function render(props: P & JSX.IntrinsicAttributes) {
    const { data } = userAccountService.profile.query({}, { enabled: false });
    const sub = data?.data.subscription;

    if (!handleInternal && !sub) {
      return (
        <MyEmptyStateLock
          className={
            "w-full text-center self-stretch grid place-items-center " +
            className
          }
        />
      );
    }
    return (
      <WrapperComponent
        {...props}
        LockComponent={MyEmptyStateLock}
        isPremium={!!sub}
      />
    );
  };
}
