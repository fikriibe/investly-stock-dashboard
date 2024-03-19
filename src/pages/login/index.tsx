import { MyFooter } from "@components/organisms";
import { MyLayout } from "@components/template";
import LoginPage from "@features/login";

const Page = () => (
  <MyLayout title="Login" desc="Stock Dashboard Login">
    <div className="min-h-[100dvh] flex flex-col [&>:first-child]:flex-1">
      <LoginPage />
      <MyFooter />
    </div>
  </MyLayout>
);

export default Page;
