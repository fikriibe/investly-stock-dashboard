import { Modal } from "flowbite-react";
import React from "react";
import FinancialCompareChart, {
  FinancialCompareChartProps,
} from "../financial-compare-chart";
import { MyButton, MyText } from "@components/atoms";

interface Props extends FinancialCompareChartProps {
  onClose: () => void;
}

const FinancialCaptureResult = ({ rows, onClose }: Props) => {
  return (
    <Modal show size="4xl">
      <div className="flex flex-col gap-4 p-4 bg-neutral-700 rounded-md">
        <MyText variant="heading-lg">Capture Chart</MyText>
        <div className="bg-surface p-4 border border-neutral-600 rounded-md">
          <FinancialCompareChart rows={rows} hideInteraction />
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
          <MyButton size="small">Export</MyButton>
        </div>
      </div>
    </Modal>
  );
};

export default FinancialCaptureResult;
