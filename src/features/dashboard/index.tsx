import React, { useCallback, useEffect, useState } from "react";
import { IndexList } from "../news/components/IndexList";
import { localTemp } from "@infra/libs/storage";
import { MyDivider } from "@components/atoms";
import { NewsList } from "@features/news/components";

const Dashboard = () => {
  const [indexData, setIndexData] = useState([]);
  const { logout } = localTemp.useAuthStore();

  // /* TODO: REMOVE DUMMY DATA */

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
    <div className="flex h-fit flex-col py-6 overflow-y-auto">
      <IndexList data={indexData} />
      <MyDivider className="mt-6" />
      <div className="grid grid-cols-2 gap-6 my-6 h-fit max-w-[1232px] items-center self-center">
        <NewsList showButton={true} />
        {/* TODO: ADD TAB CONTENT HERE */}
      </div>
      <button onClick={logout}>logout</button>
    </div>
  );
};

export default Dashboard;
