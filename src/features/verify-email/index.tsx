import { MyButton, MyText } from "@components/atoms";
import { HttpResponseError } from "@infra/libs/http-base-service";
import { authService, userAccountService } from "@infra/services";
import { useRouter } from "next/router";
import { memo, useEffect } from "react";
import { toast } from "react-toastify";
import { ROUTES } from "src/routes";

const NeedVerification = () => {
  const { data } = userAccountService.profile.query(
    {},
    {
      staleTime: 30 * 60 * 1000,
    }
  );
  const { query, replace } = useRouter();
  const { mutate, isLoading } = userAccountService.verification.mutation({
    onError: (error) => {
      const { response } = error as HttpResponseError<string>;
      if (response?.data.messages === "email sudah diverifikasi") {
        return;
      }
      toast.error(response?.data.messages ?? "");
    },
  });
  const resend = userAccountService.resend.mutation({
    onSuccess: ({ messages }) =>
      toast.success(messages || "Success resend email"),
  });
  const hash = (query?.hash as string) ?? "";
  const user_id = (query?.user_id as string) ?? "";
  const token = (query?.token as string) ?? "";

  useEffect(() => {
    if (hash && user_id && token) {
      mutate(
        { hash, user_id, token },
        {
          onSuccess: () => {
            authService.setIsEmailVerify(true);
            replace(ROUTES.DASHBOARD);
          },
        }
      );
    }
  }, [hash, replace, token, user_id, mutate]);

  return (
    <div className="grid place-content-center py-12">
      <div className="max-w-[475px] w-full text-center items-center flex flex-col gap-6">
        <MyText variant="heading-xl" color="text-neutral-100">
          Please verify your email
        </MyText>
        <MyText variant="paragraph-sm" color="text-neutral-100">
          You’re almost there! We sent an email to <br />
          {/* TODO: dynamic email */}
          <strong>{data?.data.email ?? "your email"}</strong>
        </MyText>
        <MyText variant="paragraph-sm" color="text-neutral-100">
          Just click on the link in that email to complete your sign up. If you
          don’t see it, you may need to <strong>check your spam</strong> folder.
        </MyText>
        <MyText variant="paragraph-md" color="text-neutral-100">
          Still can’t find the email? No problem.
        </MyText>
        <MyButton
          onClick={resend.mutate}
          isLoading={resend.isLoading || isLoading}
        >
          Resend Verification Email
        </MyButton>
      </div>
    </div>
  );
};

export default memo(NeedVerification);
