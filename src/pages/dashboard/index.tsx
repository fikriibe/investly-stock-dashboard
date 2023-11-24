import { MyLayout } from "@components/template";
import DashboardPage from "@features/dashboard";

const Page = () => (
  <MyLayout title="Dashboard" desc="Stock Dashboard">
    <DashboardPage />
  </MyLayout>
);

export default Page;
