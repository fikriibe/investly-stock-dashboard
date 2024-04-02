import DashboardAUM from "@features/discover/components/dashboard-aum";
import AUMByFund from "@features/discover/components/dashboard-aum-by-fund";

const DiscoverDashboard = () => {
  return (
    <>
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        <DashboardAUM />
        <AUMByFund />
      </div>
    </>
  );
};

export default DiscoverDashboard;
