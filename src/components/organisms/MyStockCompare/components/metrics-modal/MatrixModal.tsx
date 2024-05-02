import { MyButton, MyIcon, MyText } from "@components/atoms";
import { Modal, Spinner } from "flowbite-react";
import React, {
  FC,
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useState,
} from "react";
import { themes } from "./config";
import { MySearchInput, MyTabs } from "@components/molecules";
import { Column } from "../compare-table";
import { ListMatrixTab, useMatrixModal } from "./useMatrixModal";
import { StockType } from "@infra/services/stock/type";
import { useSearchSuggestionMatrix } from "./useSearchSuggestionMatrix";

//#region TYPES
type Props = {
  onSaveLocalMetrics: (selected: StockType.Matrix[]) => void;
};

type ElementProps = {
  children: React.ReactNode;
  label: string;
  handleClick: () => void;
};

type ListMetricProps = {
  list: StockType.Matrix[];
  selected: Column<any>[];
  onClickItem?: (item: StockType.Matrix) => void;
};

export type MetricModalHandler = {
  show: (title: string, initialMatrix?: StockType.Matrix[]) => void;
};
//#endregion

const MatrixModal = forwardRef<MetricModalHandler, Props>(
  ({ onSaveLocalMetrics }, ref) => {
    const {
      isButtonDisabled,
      isLoading,
      selected,
      listMatrix,
      fetchDictMatrix,
      resetSelected,
      setSelected,
      onClickMetric,
      onClickMetricBox,
    } = useMatrixModal();

    const { onChangeInput, resetSuggestion, showReset, suggestion, searchRef } =
      useSearchSuggestionMatrix();

    const [show, setShow] = useState<boolean>(false);
    const [headerTitle, setHeaderTitle] = useState("");

    const handleClose = useCallback(() => {
      resetSelected();
      setShow(false);
    }, [resetSelected]);

    const onModalClose = useCallback(() => {
      handleClose();
    }, [handleClose]);

    const onClickSuggestion = useCallback(
      (item: StockType.Matrix) => {
        setSelected((prev) => [...prev, item]);
        resetSuggestion();
      },
      [resetSuggestion, setSelected]
    );

    const renderTags = useCallback(
      (item: StockType.Matrix) => (
        <Element
          key={item.code}
          label={item.label}
          handleClick={() => onClickMetric(item)}
        >
          <MyIcon name="times" size={12} />
        </Element>
      ),
      [onClickMetric]
    );

    const renderTabs = useCallback(
      ({ title, matrix }: ListMatrixTab, idx: number) => {
        const converted = title.charAt(0).toUpperCase() + title.slice(1);
        return {
          key: `${idx}-${title}`,
          title: converted,
          children: (
            <ListMetrics
              list={matrix}
              selected={selected}
              onClickItem={onClickMetricBox}
            />
          ),
        };
      },
      [onClickMetricBox, selected]
    );

    useImperativeHandle(ref, () => ({
      show: (title: string, initialMatrix?: StockType.Matrix[]) => {
        if (initialMatrix) {
          setSelected(initialMatrix);
        }
        setHeaderTitle(title);
        setShow(true);
      },
    }));

    const onSave = useCallback(() => {
      onSaveLocalMetrics(selected);
      setShow(false);
    }, [onSaveLocalMetrics, selected]);

    useEffect(() => {
      if (show) {
        fetchDictMatrix({});
      }
    }, [fetchDictMatrix, resetSelected, show]);

    return (
      <Modal show={show} theme={themes} size={"5xl"}>
        <Modal.Body theme={themes.body}>
          <div>
            <div id="header-modal-metrics" className="flex flex-col px-6">
              <MyText variant="heading-lg">
                {`Edit Metrics to Display in “${headerTitle}” View`}
              </MyText>
              <div className="flex flex-wrap gap-2 py-4">
                {selected?.map(renderTags)}
              </div>
            </div>
            <div
              id="border-horizontal"
              className="h-[1px] w-full bg-neutral-600"
            />
            <div
              id="search-metrics-modal-metrics"
              className="flex px-6 py-3 relative w-[600px]"
            >
              {!!suggestion?.length && (
                <section
                  id="suggestions"
                  className="absolute top-12 left-6 rounded-lg flex flex-col overflow-y-auto shadow-xl bg-neutral-700 z-40"
                >
                  {suggestion?.map((item) => (
                    <button
                      key={item.code}
                      className="py-4 px-2 text-left hover:bg-surface"
                      onClick={() => onClickSuggestion(item)}
                    >
                      <MyText>{item.label}</MyText>
                    </button>
                  ))}
                </section>
              )}
              <MySearchInput
                size="small"
                placeholder="Search for metric"
                onChange={onChangeInput}
                handleReset={resetSuggestion}
                showReset={showReset}
                ref={searchRef}
              />
            </div>
            <div
              id="border-horizontal"
              className="h-[1px] w-full bg-neutral-600"
            />
            <div id="list-metrics-modal-metrics">
              <MyTabs data={listMatrix.map(renderTabs)}></MyTabs>
              {isLoading && (
                <div className="flex w-full h-[300px] items-center justify-center">
                  <Spinner size={"lg"} color={"purple"} />
                </div>
              )}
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

MatrixModal.displayName = "MetricModal";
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
  const renderItem = useCallback(
    ({ label, desc, ...props }: StockType.Matrix, idx: number) => {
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
          onClick={() => onClickItem?.({ label, desc, ...props })}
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
            {desc}
          </MyText>
        </button>
      );
    },
    [onClickItem, selected]
  );
  return (
    <div className="w-full grid grid-cols-2 px-4 gap-4">
      {list.map(renderItem)}
    </div>
  );
};
//#endregion

export default MatrixModal;
