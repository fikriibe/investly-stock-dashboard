import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { AuthenticationState } from "../types/AuthTempTypes";

export const useAuthStore = create<AuthenticationState>()(
  devtools(
    (set) => ({
      credentials: null,
      user: null,
      setCredentials: async (credentials) => {
        //TODO: SET CREDENTIAL LATER
      },
      setUser: (user) => set((state) => ({ user: { ...state.user, ...user } })),
      userLogout: async () => {
        //TODO: CAN LOGOUT HERE
        set({ credentials: null, user: null });
      },
    }),
    {
      name: "credentials",
    }
  )
);
