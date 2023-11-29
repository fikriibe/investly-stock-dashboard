import React, { useCallback, useEffect, useState } from "react";
import { NewsList } from "./components";
import { IndexList } from "./components/IndexList";
import { localTemp } from "@infra/libs/storage";

const Dashboard = () => {
  const [indexData, setIndexData] = useState([]);
  const { logout } = localTemp.useAuthStore();
  const getData = useCallback(async () => {
    const data = await fetch(
      "https://cdn.jsdelivr.net/gh/highcharts/highcharts@v10.3.3/samples/data/usdeur.json"
    ).then((response) => response.json());
    setIndexData(data);
  }, []);

  useEffect(() => {
    getData();
  }, [getData]);

  return (
    <div className="flex h-screen mx-60 flex-col">
      <IndexList data={indexData} />
      <NewsList />
      <button onClick={logout}>logout</button>
    </div>
  );
};

export default Dashboard;
