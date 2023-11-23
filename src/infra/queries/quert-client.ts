import { QueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { HttpResponseError } from "@infra/libs/http-base-service";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      //@ts-ignore
      cacheTime: 1000 * 60 * 60 * 24,
      retry: false,
      refetchOnWindowFocus: false,
    },
    mutations: {
      onError(error) {
        toast.error(
          (error as HttpResponseError<string>).response?.data.messages ??
            "Internal Server Error"
        );
      },
    },
  },
});
