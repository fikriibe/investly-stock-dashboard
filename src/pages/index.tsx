import { MyLayoutUser } from "@components/template";
import DashboardPage from "@features/dashboard";

const Page = () => (
  <MyLayoutUser title="Dashboard" desc="Stock Dashboard">
    <DashboardPage />;
  </MyLayoutUser>
);

export default Page;
