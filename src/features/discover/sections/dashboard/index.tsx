import DashboardAUM from "@features/discover/components/dashboard-aum";

const DiscoverDashboard = () => {
  return (
    <>
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        <DashboardAUM />
      </div>
    </>
  );
};

export default DiscoverDashboard;
