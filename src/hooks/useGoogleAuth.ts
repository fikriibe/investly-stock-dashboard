import { useAuthStore } from "@infra/libs/storage/localTemp/store";
import { userAccountService } from "@infra/services";
import { useGoogleLogin } from "@react-oauth/google";
import { toast } from "react-toastify";

export default function useGoogleAuth() {
  const { login } = useAuthStore();
  const { mutate: mutateGoogle, isLoading: isLoadingGoogle } =
    userAccountService.googleAuth.mutation();
  const googleAuth = useGoogleLogin({
    onSuccess: (credentialResponse) => {
      mutateGoogle(
        { token: credentialResponse.access_token },
        { onSuccess: ({ data }) => login(data) }
      );
    },
    onError: () => {
      toast.error("Something went wrong please try again");
    },
  });

  return { googleAuth, isLoadingGoogle };
}
