import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Card, Label, TextInput } from "flowbite-react";
import Image from "next/image";
import { authService, userAccountService } from "@infra/services";
import { useCallback } from "react";
import { localTemp } from "@infra/libs/storage";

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
  const { mutate } = userAccountService.login.mutation();
  const { register, handleSubmit } = useForm({
    defaultValues,
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = useCallback(
    (val: LoginSchema) =>
      mutate(val, {
        onSuccess: ({ data }) => {
          authService.setCredential(data);
          login(data);
        },
      }),
    [login, mutate]
  );

  return (
    <div className="flex h-screen items-center justify-center">
      <Card className="m-auto w-full max-w-md">
        <Image
          alt="Investly logo"
          height="62"
          src="/vercel.svg"
          width="62"
          className="self-center"
        />
        <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>
          <div>
            <div className="mb-2 block">
              <Label htmlFor="email" value="Email" />
            </div>
            <TextInput
              id="email"
              placeholder="email"
              required
              {...register("email")}
            />
          </div>
          <div>
            <div className="mb-2 block">
              <Label htmlFor="password" value="Password" />
            </div>
            <TextInput
              id="password"
              type="password"
              required
              {...register("password")}
            />
          </div>
          <Button type="submit">Submit</Button>
        </form>
      </Card>
    </div>
  );
};

export default Login;
