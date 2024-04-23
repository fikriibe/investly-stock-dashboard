import { MyButton, MyIcon, MyText } from "@components/atoms";
import { Modal } from "flowbite-react";
import React, {
  FC,
  forwardRef,
  useCallback,
  useImperativeHandle,
  useState,
} from "react";
import {
  ListMetrics,
  Metrics,
  Table,
  themes,
  useCustomMetrics,
} from "./config";
import { MySearchInput, MyTabs } from "@components/molecules";
import { Column } from "../compare-table";
import { formatNumber, formatSymbolPercentage } from "@utils/string";
import { getColorForValue } from "@utils/color";

//#region TYPES
type Props = {
  views: Table<any>;
  //TODO: LATER MAY DOES NOT NEED THIS
  onSaveLocalMetrics: (view: Table<any>) => void;
};

type ElementProps = {
  children: React.ReactNode;
  label: string;
  handleClick: () => void;
};

type ListMetricProps = {
  list: Metrics[];
  selected: Column<any>[];
  onClickItem?: (item: Column<any>) => void;
};

export type MetricModalHandler = {
  show: () => void;
};
//#endregion

const MetricsModal = forwardRef<MetricModalHandler, Props>(
  ({ views, onSaveLocalMetrics }, ref) => {
    const {
      isButtonDisabled,
      selected,
      resetState,
      listMetrics,
      onClickMetric,
      onClickMetricBox,
      onSaveMetric,
    } = useCustomMetrics(views);
    const [show, setShow] = useState<boolean>(false);

    const handleClose = useCallback(() => setShow(false), []);

    const onModalClose = useCallback(() => {
      resetState();
      handleClose();
    }, [handleClose, resetState]);

    const renderTags = useCallback(
      (item: Column<any>) => (
        <Element
          key={item.label}
          label={item.label}
          handleClick={() => onClickMetric(item)}
        >
          <MyIcon name="times" size={12} />
        </Element>
      ),
      [onClickMetric]
    );

    const renderTabs = useCallback(
      ({ title, metrics }: ListMetrics, idx: number) => {
        return {
          key: `${idx}-${title}`,
          title,
          children: (
            <ListMetrics
              list={metrics}
              selected={selected}
              onClickItem={onClickMetricBox}
            />
          ),
        };
      },
      [onClickMetricBox, selected]
    );

    useImperativeHandle(ref, () => ({
      show: () => setShow(true),
    }));

    const onSave = useCallback(() => {
      onSaveMetric();
      //TODO: MAY REMOVE THIS LATER
      onSaveLocalMetrics({ title: views.title, column: selected });
      setShow(false);
    }, [onSaveLocalMetrics, onSaveMetric, selected, views.title]);

    return (
      <Modal show={show} theme={themes} size={"5xl"}>
        <Modal.Body theme={themes.body}>
          <div>
            <div id="header-modal-metrics" className="flex flex-col px-6">
              <MyText variant="heading-lg">
                {`Edit Metrics to Display in “${views?.title}” View`}
              </MyText>
              <div className="flex flex-wrap gap-2 py-4">
                {selected?.map(renderTags)}
              </div>
            </div>
            <div
              id="border-horizontal"
              className="h-[1px] w-full bg-neutral-600"
            />
            <div id="search-metrics-modal-metrics" className="px-4 py-3">
              <MySearchInput
                size="small"
                placeholder="Search for metric"
                className="w-1/3"
              />
            </div>
            <div
              id="border-horizontal"
              className="h-[1px] w-full bg-neutral-600"
            />
            <div id="list-metrics-modal-metrics">
              <MyTabs data={listMetrics.map(renderTabs)}></MyTabs>
            </div>
            <div
              id="footer-modal-metrics"
              className="flex w-full justify-end flex-row gap-2 px-6 mt-2"
            >
              <MyButton
                size="small"
                variant="secondary"
                color="error"
                onClick={onModalClose}
              >
                Cancel
              </MyButton>
              <MyButton
                size="small"
                variant="primary"
                disabled={isButtonDisabled}
                onClick={onSave}
              >
                Save Changes
              </MyButton>
            </div>
          </div>
        </Modal.Body>
      </Modal>
    );
  }
);

MetricsModal.displayName = "MetricModal";
//#region CHILDREN
// TODO: NEED TO MAKE ELEMENT INTO ATOM LATER (DESIGN SYSTEM)
const Element: FC<ElementProps> = ({ handleClick, children, label }) => {
  return (
    <button
      className="flex rounded-full bg-surface flex-row w-fit px-4 h-8 items-center gap-2 border boder-neutral-600"
      onClick={handleClick}
    >
      <MyText variant="button-sm" color="text-neutral-100">
        {label}
      </MyText>
      {children}
    </button>
  );
};

const ListMetrics: FC<ListMetricProps> = ({ list, selected, onClickItem }) => {
  const handleClickItem = useCallback(
    (label: string) => {
      const params: Column<any> = {
        label,
        renderCell: ({ price, pricePercentage }) => (
          <div className="flex items-center justify-between">
            <MyText variant="paragraph-md">Rp {formatNumber(price)}</MyText>
            <MyText
              variant="paragraph-sm"
              color={getColorForValue(pricePercentage)}
            >
              {formatSymbolPercentage(pricePercentage)}
            </MyText>
          </div>
        ),
      };
      onClickItem?.(params);
    },
    [onClickItem]
  );

  const renderItem = useCallback(
    ({ label, description }: Metrics, idx: number) => {
      const isActive = !!selected?.filter((item) => item.label === label)
        .length;
      return (
        <button
          key={`${idx}-${label}`}
          type="button"
          className={`w-full p-3 border flex flex-col  rounded-[12px] ${
            isActive
              ? "bg-surface border-surface"
              : "bg-neutral-700 border-neutral-600"
          }`}
          onClick={() => handleClickItem(label)}
        >
          <div className="flex w-full flex-row justify-between items-center">
            <MyText variant="heading-sm" containerStyle="mb-1">
              {label}
            </MyText>
            {isActive && (
              <MyIcon name="check-circle" size={20} fill="primary-300" />
            )}
          </div>
          <MyText variant="paragraph-sm" color="text-neutral-500">
            {description}
          </MyText>
        </button>
      );
    },
    [handleClickItem, selected]
  );
  return (
    <div className="w-full grid grid-cols-2 px-4 gap-4">
      {list.map(renderItem)}
    </div>
  );
};
//#endregion

export default MetricsModal;
