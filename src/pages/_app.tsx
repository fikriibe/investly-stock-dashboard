import { AppProps } from "next/app";
import { FC, Suspense, useEffect, useState } from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../styles/globals.css";
import { QueryProvider } from "@infra/queries";
import { storage } from "@infra/libs/storage/localPersist";
import { useAuthStore } from "@infra/libs/storage/localTemp/store/AuthStore";
import { authService } from "@infra/services";
import { useRouter } from "next/router";
import { ROUTES } from "src/routes";
import { MyLayout } from "@components/template";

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
        <MyLayout {...pageProps}>
          <Component {...pageProps} />
        </MyLayout>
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
    console.log(storage.get("THEME"));
    if (
      storage.get("THEME") === "dark" ||
      (storage.get("THEME") === null &&
        window.matchMedia("(prefers-color-scheme: dark)").matches)
    ) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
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
      <QueryProvider>
        <AppAuth {...props} />
      </QueryProvider>
    </Suspense>
  );
};

export default App;
