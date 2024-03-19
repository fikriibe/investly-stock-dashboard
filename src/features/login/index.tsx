import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import { userAccountService } from "@infra/services";
import { useCallback } from "react";
import { localTemp } from "@infra/libs/storage";
import {
  MyButton,
  MyDivider,
  MyGoogleButton,
  MyText,
  MyTextInput,
} from "@components/atoms";
import Link from "next/link";
import { MyTextInputPassword } from "@components/molecules";

const loginSchema = z.object({
  email: z.string().min(1).email(),
  password: z.string().min(1),
});

type LoginSchema = z.infer<typeof loginSchema>;

const defaultValues: LoginSchema = {
  email: "",
  password: "",
};

const Login = () => {
  const { login } = localTemp.useAuthStore();
  const { mutate, isLoading } = userAccountService.login.mutation();
  const {
    register,
    handleSubmit,
    formState: { isValid, errors },
  } = useForm({
    defaultValues,
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = useCallback(
    (val: LoginSchema) =>
      mutate(val, {
        onSuccess: ({ data }) => login(data),
      }),
    [login, mutate]
  );

  return (
    <div className="flex flex-col items-center justify-center">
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
        <form className="flex flex-col gap-8" onSubmit={handleSubmit(onSubmit)}>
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
          <MyGoogleButton isLogin />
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
