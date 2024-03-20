import {
  MyButton,
  MyDivider,
  MyGoogleButton,
  MyText,
  MyTextInput,
} from "@components/atoms";
import { MyTextInputPassword } from "@components/molecules/input-password";
import { Checkbox } from "flowbite-react";
import Image from "next/image";
import Link from "next/link";
import { memo } from "react";
import useControllerRegister from "./hooks/useControllerRegister";

const Register = () => {
  const {
    isValid,
    isLoading,
    errors,
    handleSubmit,
    onSubmit,
    register,
    googleRegister,
  } = useControllerRegister();
  return (
    <div className="grid place-content-center py-16">
      <form
        className="flex flex-col gap-4 max-w-[320px]"
        onSubmit={handleSubmit(onSubmit)}
      >
        <Image
          className="self-center"
          src="/logo-white.webp"
          alt=""
          width={120}
          height={25}
          quality={50}
        />
        <MyText
          variant="heading-xl"
          containerStyle="py-4 text-center"
          color="text-neutral-100"
        >
          Create your account
        </MyText>
        <MyTextInput
          label="Name"
          placeholder="e.g. Budi Prakasa"
          {...register("name")}
          errorText={errors.name?.message}
        />
        <MyTextInput
          label="Email"
          placeholder="name@company.com"
          {...register("email")}
          errorText={errors.email?.message}
        />
        <MyTextInputPassword
          label="Password"
          placeholder="Password"
          helperText="Ensure passwords are alphanumeric and include at least one special symbol to enhance security."
          {...register("password")}
          errorText={errors.password?.message}
        />
        <div className="pt-4 flex gap-4">
          <Checkbox {...register("agreement")} />
          <MyText variant="paragraph-sm" color="text-neutral-500">
            By creating an account, you are agreeing to our Terms of Service and
            Privasi Police.
          </MyText>
        </div>
        <MyButton
          isFull
          type="submit"
          disabled={!isValid}
          isLoading={isLoading}
        >
          Register
        </MyButton>
      </form>
      <section id="google-login">
        <MyDivider
          variant="center-text"
          textCenter="or"
          direction="horizontal"
          className="my-8"
        />
        <MyGoogleButton onClick={() => googleRegister()} />
      </section>
      <section id="link-to-register" className="mt-8">
        <MyText variant="paragraph-sm" textClass="text-center">
          {`Already have an account? `}
          <Link
            href="/login"
            className="text-primary-300 font-inter font-semibold"
          >
            Login here
          </Link>
        </MyText>
      </section>
    </div>
  );
};

export default memo(Register);
