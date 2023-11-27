import React from "react";
import { NewsList } from "./components";
import { localTemp } from "@infra/libs/storage";

const Dashboard = () => {
  const { logout } = localTemp.useAuthStore();
  return (
    <>
      <button onClick={logout}>logout</button>
      <div className="flex h-screen mx-60">
        <NewsList />
      </div>
    </>
  );
};

export default Dashboard;
