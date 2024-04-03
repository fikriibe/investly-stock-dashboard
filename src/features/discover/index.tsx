import { MyText } from "@components/atoms";
import { MyTabs } from "@components/molecules";
import DiscoverDashboard from "./sections/dashboard";
import DiscoverSummary from "./sections/summary";

const Discover = () => {
  return (
    <div className="my-4 mx-6">
      <MyText variant="heading-lg" textClass="mb-4">
        Discover
      </MyText>
      <MyTabs
        data={[
          { title: "Dashboard", children: <DiscoverDashboard /> },
          { title: "Summary", children: <DiscoverSummary /> },
        ]}
      />
    </div>
  );
};

export default Discover;
