import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { localTemp } from "@infra/libs/storage";
import { userAccountService } from "@infra/services";
import { useCallback } from "react";
import useGoogleAuth from "@hooks/useGoogleAuth";

const loginSchema = z.object({
  email: z.string().min(1).email(),
  password: z.string().min(1),
});

type LoginSchema = z.infer<typeof loginSchema>;

const defaultValues: LoginSchema = {
  email: "",
  password: "",
};

export default function useLoginController() {
  const { login } = localTemp.useAuthStore();
  const { mutate, isLoading } = userAccountService.login.mutation();
  const { googleAuth: googleLogin } = useGoogleAuth();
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
  return {
    isLoading,
    register,
    handleSubmit,
    isValid,
    errors,
    onSubmit,
    googleLogin,
  };
}
