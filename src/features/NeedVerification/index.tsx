import { MyButton, MyText } from "@components/atoms";
import { memo } from "react";

const NeedVerification = () => {
  return (
    <div className="grid place-content-center py-12">
      <div className="max-w-[475px] w-full text-center items-center flex flex-col gap-6">
        <MyText variant="heading-xl" color="text-neutral-100">
          Please verify your email
        </MyText>
        <MyText variant="paragraph-sm" color="text-neutral-100">
          You’re almost there! We sent an email to <br />
          {/* TODO: dynamic email */}
          <strong>syauqi@abc.com</strong> 
        </MyText>
        <MyText variant="paragraph-sm" color="text-neutral-100">
          Just click on the link in that email to complete your sign up. If you
          don’t see it, you may need to <strong>check your spam</strong> folder.
        </MyText>
        <MyText variant="paragraph-md" color="text-neutral-100">
          Still can’t find the email? No problem.
        </MyText>
        <MyButton>Resend Verification Email</MyButton>
      </div>
    </div>
  );
};

export default memo(NeedVerification);
