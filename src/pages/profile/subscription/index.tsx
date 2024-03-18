import { MyLayoutUser } from "@components/template";
import Subscription from "@features/profile/subscription";

const Page = () => {
  return (
    <MyLayoutUser title="My Account" desc="My Account Page">
      <Subscription />
    </MyLayoutUser>
  );
};

export default Page;
