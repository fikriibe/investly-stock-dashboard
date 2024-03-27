import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAuthStore } from "@infra/libs/storage/localTemp/store";
import { userAccountService } from "@infra/services";
import { useCallback } from "react";
import useGoogleAuth from "@hooks/useGoogleAuth";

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
export default function useControllerRegister() {
  const { googleAuth: googleRegister } = useGoogleAuth();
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
  return {
    isLoading,
    register,
    handleSubmit,
    isValid,
    errors,
    onSubmit,
    googleRegister,
  };
}
