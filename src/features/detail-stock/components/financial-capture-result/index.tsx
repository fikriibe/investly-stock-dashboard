import { Modal } from "flowbite-react";
import React, { useCallback, useRef } from "react";
import FinancialCompareChart, {
  FinancialCompareChartProps,
} from "../financial-compare-chart";
import { MyButton, MyText } from "@components/atoms";
import { StockType } from "@infra/services/stock/type";
import Image from "next/image";
import { downloadPng } from "@utils/download";
import { toast } from "react-toastify";
import { getMoment } from "@utils/dateFormat";

interface Props extends FinancialCompareChartProps {
  onClose: () => void;
  stock: StockType.Price.Response["data"]["stock"];
}

const FinancialCaptureResult = ({ rows, onClose, stock }: Props) => {
  const ref = useRef<HTMLDivElement>(null);

  const download = useCallback(() => {
    if (!ref.current) {
      return toast.error("Chart Not Found");
    }
    downloadPng(
      ref.current,
      "download",
      `${stock.name.replace(/\s/g, "")}_ChartType_${getMoment(
        Object.keys(rows.at(0)?.data ?? {}).at(0)
      ).format("YYYYMMDD")}.png`
    );
  }, [rows, stock.name]);

  return (
    <Modal show size="4xl">
      <div className="flex flex-col gap-4 p-4 bg-neutral-700 rounded-md">
        <MyText variant="heading-lg">Capture Chart</MyText>
        <div
          ref={ref}
          className="bg-surface p-4 border border-neutral-600 rounded-md flex flex-col items-center"
        >
          <div className="w-[52px] h-[52px] rounded-full overflow-hidden mb-4">
            <Image src={stock.logo_url} width={52} height={52} alt="" />
          </div>
          <MyText variant="heading-lg" textClass="mb-1">
            {stock.name}
          </MyText>
          <MyText
            variant="paragraph-md"
            color="text-neutral-400"
            textClass="mb-6"
          >
            IDX:{stock.code}
          </MyText>
          <div className="w-full">
            <FinancialCompareChart rows={rows} hideInteraction />
          </div>
        </div>
        <div className="flex justify-end gap-2">
          <MyButton
            size="small"
            variant="secondary"
            color="error"
            onClick={onClose}
          >
            Cancel
          </MyButton>
          <MyButton size="small" onClick={download}>
            Export
          </MyButton>
        </div>
      </div>
    </Modal>
  );
};

export default FinancialCaptureResult;
