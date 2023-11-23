import { useAuthStore } from "@infra/libs/storage/localTemp/store/AuthStore";
import React from "react";
import { NewsList } from "./components";

const Dashboard = () => {
  return (
    <div className="flex h-screen mx-60">
      <NewsList />
    </div>
  );
};

export default Dashboard;
