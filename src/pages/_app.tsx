import { AppProps } from "next/app";
import { FC, Suspense, useEffect, useState } from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../styles/globals.css";
import { QueryProvider } from "@infra/queries";
import { localPersistHandler } from "@infra/libs/storage/localPersist";
import { MyLayout } from "@components/template";

const AppAuth: FC<AppProps> = function ({ Component, pageProps }): JSX.Element {
  //TODO: WRAP AUTH CONDITIONING
  const isLogin = true;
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
    localPersistHandler.setPersistData("COLOR_THEME", "light");
    localPersistHandler.setPersistData("THEME", "light");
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
