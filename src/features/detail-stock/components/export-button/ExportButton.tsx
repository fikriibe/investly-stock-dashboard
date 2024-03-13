import React, { FC, useCallback, useState } from "react";
import { MyFilter } from "@components/atoms";
import { CSVLink } from "react-csv";
import { useClickOutside } from "src/hooks/useClickOutside";
import { downloadExcel } from "@utils/download";

type Props = {
  data: (string | number | undefined)[][];
  fileName?: string;
};

const ExportButton: FC<Props> = ({ data, fileName }) => {
  const [isShowPopup, setShowPopup] = useState(false);
  const { componentRef } = useClickOutside(() => togglePopup());

  const togglePopup = useCallback((e?: React.MouseEvent<HTMLButtonElement>) => {
    e?.stopPropagation();
    setShowPopup((prev) => !prev);
  }, []);

  const onDownloadExcel = useCallback(() => {
    setShowPopup(false);
    downloadExcel(data, fileName);
    return;
  }, [data, fileName]);

  return (
    <div className="relative">
      {isShowPopup && (
        <div
          ref={componentRef}
          className="absolute rounded-lg bg-neutral-700 w-40 h-fit right-0 top-4 flex flex-col overflow-hidden"
        >
          <CSVLink
            data={data}
            filename={`${fileName ?? "FinancialData"}.csv`}
            target="_blank"
            className="cursor-pointer hover:bg-neutral-600 active:bg-neutral-700 font-inter text-neutral-100 text-sm px-4 py-2"
          >
            CSV (.csv)
          </CSVLink>
          <a
            className="cursor-pointer hover:bg-neutral-600 active:bg-neutral-700 font-inter text-neutral-100 text-sm px-4 py-2"
            onClick={onDownloadExcel}
          >
            Excel (.xlsx)
          </a>
        </div>
      )}
      <MyFilter leftIcon="download" size="sm" onClick={togglePopup}>
        Export
      </MyFilter>
    </div>
  );
};

export default ExportButton;
