import { MyLayoutUser } from "@components/template";
import { useAuthStore } from "@infra/libs/storage/localTemp/store/AuthStore";
import { QueryProvider } from "@infra/queries";
import { authService } from "@infra/services";
import { AppProps } from "next/app";
import { useRouter } from "next/router";
import { FC, Suspense, useEffect, useState } from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { ROUTES } from "src/routes";
import "../styles/globals.css";

import flowbiteTheme from "@styles/flowbiteTheme";
import { Flowbite } from "flowbite-react";

const AppAuth: FC<AppProps> = function ({ Component, pageProps }): JSX.Element {
  const { isLogin, setIsLogin } = useAuthStore();
  const { pathname, replace } = useRouter();

  useEffect(() => {
    setIsLogin(authService.isAuthenticated());
    if (isLogin && pathname === ROUTES.LOGIN) {
      replace(ROUTES.DASHBOARD);
    } else if (!isLogin && pathname !== ROUTES.LOGIN) {
      replace(ROUTES.LOGIN);
    }
  }, [setIsLogin, isLogin, pathname, replace]);

  return (
    <>
      {isLogin ? (
        <MyLayoutUser {...pageProps}>
          <Component {...pageProps} />
        </MyLayoutUser>
      ) : (
        <>
          <Component {...pageProps} />
        </>
      )}
      <ToastContainer autoClose={2000} />
    </>
  );
};

const App: FC<AppProps> = function (props): JSX.Element {
  const [showChild, setShowChild] = useState(false);
  useEffect(() => {
    setShowChild(true);
    //TODO: ACTIVATE WHEN THERES WHITE THEME
    // if (
    //   storage.get("THEME") === "dark" ||
    //   (storage.get("THEME") === null &&
    //     window.matchMedia("(prefers-color-scheme: dark)").matches)
    // ) {
    //   document.documentElement.classList.add("dark");
    // } else {
    //   document.documentElement.classList.remove("dark");
    // }
    document.documentElement.classList.add("dark");
  }, []);

  if (typeof window === "undefined" || !showChild) {
    return <></>;
  }

  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center">
          <div> Loading... </div>
        </div>
      }
    >
      <Flowbite theme={flowbiteTheme}>
        <QueryProvider>
          <AppAuth {...props} />
        </QueryProvider>
      </Flowbite>
    </Suspense>
  );
};

export default App;
