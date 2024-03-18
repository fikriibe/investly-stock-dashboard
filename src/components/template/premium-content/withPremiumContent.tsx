import { MyText } from "@components/atoms";
import { userAccountService } from "@infra/services";
import { FC } from "react";

export function withPremiumContent<P = any>(WrapperComponent: FC<P>) {
  return function render(props: P & JSX.IntrinsicAttributes) {
    const { data } = userAccountService.profile.query({}, { enabled: false });
    const sub = data?.data.subscription;
    return sub ? (
      <WrapperComponent {...props} />
    ) : (
      <div className="w-full text-center self-stretch grid place-items-center">
        <MyText variant="paragraph-md">lock</MyText>
      </div>
    );
  };
}
