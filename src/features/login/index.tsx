import Image from "next/image";
import {
  MyButton,
  MyDivider,
  MyGoogleButton,
  MyText,
  MyTextInput,
} from "@components/atoms";
import Link from "next/link";
import { MyTextInputPassword } from "@components/molecules";
import useLoginController from "./hooks/useLoginController";

const Login = () => {
  const {
    register,
    errors,
    googleLogin,
    handleSubmit,
    isLoading,
    isValid,
    onSubmit,
  } = useLoginController();

  return (
    <div className="flex flex-col items-center justify-center my-16">
      <section
        id="form-login-section"
        className="w-full flex flex-col max-w-[320px] gap-8"
      >
        <Image
          className="self-center"
          src="/logo-white.webp"
          alt=""
          width={120}
          height={25}
          quality={50}
        />
        <MyText variant="heading-xl" textClass="text-center">
          Login to your account
        </MyText>
        <form
          className="flex flex-col gap-y-4 "
          onSubmit={handleSubmit(onSubmit)}
        >
          <MyTextInput
            id="email"
            label="Email"
            placeholder="Input your email"
            {...register("email")}
            errorText={errors.email?.message}
          />

          <MyTextInputPassword
            id="password"
            label="Password"
            placeholder="Input you password"
            {...register("password")}
            errorText={errors.password?.message}
            className="mb-4"
          />
          <MyButton
            isLoading={isLoading}
            isFull
            disabled={!isValid}
            variant="primary"
            type="submit"
          >
            Login
          </MyButton>
        </form>
        <section id="google-login">
          <MyDivider
            variant="center-text"
            textCenter="or"
            direction="horizontal"
            className="mb-8"
          />
          <MyGoogleButton isLogin onClick={() => googleLogin()} />
        </section>
        <section id="link-to-register">
          <MyText variant="paragraph-sm" textClass="text-center">
            {`Don't have an account? `}
            <Link
              href="/register"
              className="text-primary-300 font-inter font-semibold"
            >
              Register here
            </Link>
          </MyText>
        </section>
      </section>
    </div>
  );
};

export default Login;
