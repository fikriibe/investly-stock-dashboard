import { MyText } from "@components/atoms";
import { MyTabs } from "@components/molecules";
import React from "react";
import FileTable from "./components/file-table";

const BackOffice = () => {
  return (
    <div className="min-h-screen p-6">
      <MyText variant="heading-xl" containerStyle="mb-4">
        Back Office
      </MyText>
      <MyTabs data={[{ title: "Excel Upload", children: <FileTable /> }]} />
    </div>
  );
};

export default BackOffice;
