import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card, Label, TextInput } from "flowbite-react";
import Image from "next/image";
import { userAccountService } from "@infra/services";
import { useCallback } from "react";
import { localTemp } from "@infra/libs/storage";
import { MyButton } from "@components/atoms";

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
  const { register, handleSubmit } = useForm({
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
    <div className="flex h-screen items-center justify-center">
      <Card className="m-auto w-full max-w-md">
        <Image
          alt="Investly logo"
          height={"28"}
          width={"106"}
          src="/logo-white.webp"
          className="self-center"
          priority
        />
        <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>
          <div>
            <div className="mb-2 block">
              <Label htmlFor="email" value="Email" />
            </div>
            <TextInput
              id="email"
              placeholder="Email"
              required
              {...register("email")}
            />
          </div>
          <div className="mb-4">
            <div className="mb-2 block">
              <Label htmlFor="password" value="Password" />
            </div>
            <TextInput
              id="password"
              type="password"
              required
              placeholder="Password"
              {...register("password")}
            />
          </div>
          <MyButton
            isLoading={isLoading}
            isFull
            variant="primary"
            type="submit"
          >
            Submit
          </MyButton>
        </form>
      </Card>
    </div>
  );
};

export default Login;
