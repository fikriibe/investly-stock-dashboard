import DashboardAUM from "@features/discover/components/dashboard-aum";
import AUMByFund from "@features/discover/components/dashboard-aum-by-fund";
import DashboardCompareAUM from "@features/discover/components/dashboard-compare-aum";

const DiscoverDashboard = () => {
  return (
    <>
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        <DashboardAUM />
        <AUMByFund />
        <div className="col-span-2">
          <DashboardCompareAUM />
        </div>
      </div>
    </>
  );
};

export default DiscoverDashboard;
