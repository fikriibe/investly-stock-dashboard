import { MyText } from "@components/atoms";
import { MyTabs } from "@components/molecules";
import React, { useCallback, useRef } from "react";
import FileTable from "./components/file-table";
import UploadModal, { UploadModalHandler } from "./components/upload-modal";

const BackOffice = () => {
  const modalRef = useRef<UploadModalHandler>(null);
  const onPressUpload = useCallback(() => {
    modalRef.current?.show();
  }, []);
  return (
    <>
      <div className="min-h-screen p-6">
        <MyText variant="heading-xl" containerStyle="mb-4">
          Back Office
        </MyText>
        <MyTabs
          data={[
            {
              title: "Excel Upload",
              children: <FileTable onPressUpload={onPressUpload} />,
            },
          ]}
        />
      </div>
      <UploadModal ref={modalRef} />
    </>
  );
};

export default BackOffice;
