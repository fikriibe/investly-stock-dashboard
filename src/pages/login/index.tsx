import { MyLayout } from "@components/template";
import LoginPage from "@features/login";

const Page = () => (
  <MyLayout title="Login" desc="Stock Dashboard Login">
    <LoginPage />
  </MyLayout>
);

export default Page;
