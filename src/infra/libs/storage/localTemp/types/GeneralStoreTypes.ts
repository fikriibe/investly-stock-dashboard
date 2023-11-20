import { QueryClient } from "@tanstack/react-query";

//TODO ADJUST GENERAL STORE LATER
export interface GeneralStoreType {
  isLoading: boolean;
  setIsLoading: (status?: boolean) => void;
  setQueryClient: (queryClient: QueryClient) => void;
  queryClient: QueryClient | null;
}
