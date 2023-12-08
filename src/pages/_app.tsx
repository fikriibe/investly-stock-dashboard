import { MyLayoutUser } from "@components/template";
import { useAuthStore } from "@infra/libs/storage/localTemp/store/AuthStore";
import { QueryProvider } from "@infra/queries";
import { authService } from "@infra/services";
import { AppProps } from "next/app";
import { useRouter } from "next/router";
import { FC, Suspense, useEffect, useLayoutEffect, useState } from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { PUBLIC_ROUTES, ROUTES } from "src/routes";
import "../styles/globals.css";
import { register } from "swiper/element/bundle";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";

register();
const AppAuth: FC<AppProps> = function ({ Component, pageProps }): JSX.Element {
  const { isLogin } = useAuthStore();
  const { pathname, replace } = useRouter();

  useLayoutEffect(() => {
    function checkPermission() {
      if (!isLogin && !PUBLIC_ROUTES.includes(pathname)) {
        return replace(ROUTES.LOGIN);
      }
      if (isLogin) {
        if (!authService.isEmailVerify() && pathname !== ROUTES.VERIFY_EMAIL) {
          return replace(ROUTES.VERIFY_EMAIL);
        }
        if (authService.isEmailVerify() && pathname == ROUTES.VERIFY_EMAIL) {
          return replace(ROUTES.DASHBOARD);
        }
        if (PUBLIC_ROUTES.includes(pathname)) {
          return replace(ROUTES.DASHBOARD);
        }
      }
    }
    checkPermission();
  }, [isLogin, pathname, replace]);

  return (
    <>
      {isLogin && pathname !== ROUTES.VERIFY_EMAIL ? (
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
      <QueryProvider>
        <AppAuth {...props} />
      </QueryProvider>
    </Suspense>
  );
};

export default App;
