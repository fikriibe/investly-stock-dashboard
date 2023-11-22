import { useAuthStore } from "@infra/libs/storage/localTemp/store/AuthStore";
import React from "react";

const Dashboard = () => {
  const { logout } = useAuthStore()
  return (
    <div>
      Dashboard
      <button onClick={logout}>test</button>
    </div>
  );
};

export default Dashboard;
