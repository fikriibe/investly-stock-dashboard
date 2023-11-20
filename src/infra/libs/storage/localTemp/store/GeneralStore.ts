import { QueryClient } from "@tanstack/react-query";
import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { GeneralStoreType } from "../types/GeneralStoreTypes";

//TODO: LATER CAN ADD ANOTHER STATE
export const useGeneralStore = create<GeneralStoreType>()(
  devtools((set) => ({
    isLoading: false,
    setIsLoading: (status) =>
      set((state) => ({
        isLoading: typeof status === "boolean" ? status : !state.isLoading,
      })),
    queryClient: null,
    setQueryClient: (queryClient: QueryClient) => set(() => ({ queryClient })),
  }))
);
