import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { AuthenticationState } from "../types/AuthTempTypes";
import { authService } from "@infra/services";

export const useAuthStore = create<AuthenticationState>()(
  devtools(
    (set) => {
      const setIsLogin = (isLogin: boolean) => set({ isLogin });
      return {
        isLogin: authService.isAuthenticated() ?? false,
        setIsLogin,
        login: (credentials) => {
          authService.setCredential(credentials);
          setIsLogin(true);
        },
        logout: () => {
          authService.removeCredential();
          setIsLogin(false);
        },
      };
    },
    {
      name: "credentials",
    }
  )
);
