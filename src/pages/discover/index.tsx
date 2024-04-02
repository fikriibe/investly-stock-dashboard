import { MyLayoutUser } from "@components/template";
import Discover from "@features/discover";

const DiscoverPage = () => {
  return (
    <MyLayoutUser title="Discover dashboard" desc="discover dashboard">
      <Discover />
    </MyLayoutUser>
  );
};

export default DiscoverPage;
