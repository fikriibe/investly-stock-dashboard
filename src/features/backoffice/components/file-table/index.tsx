import { MyButton, MyIcon, MyText } from "@components/atoms";
import MyTable from "@components/molecules/table/MyTable";
import React, { FC, useCallback } from "react";
import { fileColumn, files } from "./config";

type Props = {
  onPressUpload: () => void;
};

const FileTable: FC<Props> = ({ onPressUpload }) => {
  const UploadButton = useCallback(() => {
    return (
      <MyButton isIcon variant="secondary" onClick={onPressUpload}>
        <div className="px-3 flex items-center gap-2">
          <MyIcon name="arrow-up-line" size={12} fill="primary-300" />
          <MyText variant="button-sm" color="text-primary-300">
            Upload
          </MyText>
        </div>
      </MyButton>
    );
  }, [onPressUpload]);

  const EmptyState = () => {
    return (
      <div className="w-full flex flex-col justify-center h-64 gap-4 items-center">
        <MyIcon name="file" size={32} fill="neutral-100" />
        <MyText color="text-neutral-500" variant="paragraph-sm">
          You can upload an Excel file by pressing the upload button.
        </MyText>
        <UploadButton />
      </div>
    );
  };

  return (
    <div className="border min-h-[300px] border-neutral-600 rounded-[12px] overflow-hidden">
      <section
        id="header-file-table"
        className="flex flex-row justify-between items-center p-4 border-b border-neutral-700"
      >
        <MyText variant="heading-md">Details</MyText>
        <UploadButton />
      </section>
      <MyTable data={files} columns={fileColumn} />
      {files.length === 0 && <EmptyState />}
    </div>
  );
};

export default FileTable;
