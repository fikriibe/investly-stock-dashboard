import {
  MyButton,
  MyDivider,
  MyGoogleButton,
  MyText,
  MyTextInput,
} from "@components/atoms";
import { MyTextInputPassword } from "@components/molecules/input-password";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAuthStore } from "@infra/libs/storage/localTemp/store";
import { userAccountService } from "@infra/services";
import { Checkbox } from "flowbite-react";
import Image from "next/image";
import Link from "next/link";
import { memo, useCallback } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const alphanumericWithSpecialCharRegex =
  /^(?=.*[!@#$%^&*()_+\-=\[\]{}|;':",.<>?\/\\])[a-zA-Z0-9!@#$%^&*()_+\-=\[\]{}|;':",.<>?\/\\]+$/;

const textErrorPassword =
  "Password does not meet the required format. Please include at least 8 characters, with one number and one special character.";

const registerSchema = z.object({
  name: z.string().min(1),
  email: z.string().min(1).email("Invalid email address"),
  password: z
    .string()
    .min(8, textErrorPassword)
    .refine((val) => alphanumericWithSpecialCharRegex.test(val), {
      message: textErrorPassword,
    }),
  agreement: z.boolean().refine((val) => val),
});

type RegiterSchema = z.infer<typeof registerSchema>;

const defaultValues: RegiterSchema = {
  email: "",
  name: "",
  password: "",
  agreement: false,
};

const Register = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({
    defaultValues,
    resolver: zodResolver(registerSchema),
    mode: "onTouched",
  });
  const { login } = useAuthStore();
  const { mutate, isLoading } = userAccountService.register.mutation();

  const onSubmit = useCallback(
    ({ agreement, ...params }: RegiterSchema) => {
      mutate(params, { onSuccess: ({ data }) => login(data) });
    },
    [login, mutate]
  );

  return (
    <div className="grid place-content-center py-12">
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
        <MyGoogleButton />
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
