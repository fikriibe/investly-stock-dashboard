import {
  MyComparePriceChart,
  MySearchInput,
  MyTabs,
} from "@components/molecules";
import React, { useCallback, useMemo, useRef } from "react";
import { chartColor, getTwColor } from "@utils/color";
import { MyButton, MyIcon, MyText } from "@components/atoms";
import { useRouter } from "next/router";
import { ListGroup } from "flowbite-react";
import { StockType } from "@infra/services/stock/type";
import Image from "next/image";

import { toast } from "react-toastify";
import { useTableCompare } from "./hooks/useTableCompare";
import useCompare from "./hooks/useCompare";
import useCompareStockSearch from "./hooks/useCompareStockSearch";
import CompareAddViewModal, {
  CompareAddViewModalHandler,
} from "./components/compare-add-view-modal";
import CompareTable from "./components/compare-table";
import { MatrixModal } from "./components/metrics-modal";
import EmitenTags from "./components/emiten-tags";
import { ColumnItemValue, Table } from "./config";
import DeleteModal from "./components/delete-modal";

type Props = {
  withCompareChart?: boolean;
  title?: string;
  stockCode?: string;
};

const MyStockCompare: React.FC<Props> = ({
  withCompareChart,
  title = "Summary Table",
  stockCode,
}) => {
  const { query } = useRouter();
  const code = (query.code ?? stockCode) as string;
  const addViewRef = useRef<CompareAddViewModalHandler>(null);

  const {
    emiten,
    priceCompare,
    timeFilter,
    onClickEmitenTags,
    onChangeTimeFilter,
    setEmiten,
    onSaveComparison,
  } = useCompare({
    withCompareChart,
    code,
  });
  const {
    onSearch,
    resetSearch,
    searchRef,
    containerRef,
    showSearch,
    suggestion,
    loading,
    showReset,
    onFocusSearch,
    setShowSearch,
  } = useCompareStockSearch(emiten.map(({ code }) => code));
  const {
    tables,
    score,
    metricModalRef,
    deleteModalRef,
    activeIndex,
    onAddView,
    onSaveMetrics,
    onClickEdit,
    onChangeTab,
    onClickTrash,
    onDeleteView,
  } = useTableCompare(emiten);

  const onClickEmiten = useCallback(
    (emiten: StockType.StockList.IndexItem) => {
      setEmiten((prev) => {
        if (prev.length >= 10) {
          toast.error("Asset Max. 10");
          return prev;
        }
        if (prev.find((item) => item.code == emiten.code)) {
          return prev;
        }
        const saved = [...prev, emiten];
        onSaveComparison(saved);
        return saved;
      });
      setShowSearch(false);
    },
    [onSaveComparison, setEmiten, setShowSearch]
  );

  const renderSelectedEmitenList = useMemo(() => {
    return (
      <section
        id="selected-emiten-list"
        className="flex flex-row gap-2 mt-3 flex-wrap"
      >
        {emiten.map(({ id, code, name }, idx) => (
          <EmitenTags
            key={id}
            code={code}
            name={name}
            color={chartColor[idx]}
            onClick={onClickEmitenTags}
            useTags={withCompareChart}
          />
        ))}
      </section>
    );
  }, [emiten, onClickEmitenTags, withCompareChart]);

  const renderSuggestion = useMemo(() => {
    function renderSearchLoading(_: string, index: number) {
      return (
        <div className="animate-pulse flex gap-2 py-2 px-4 w-full" key={index}>
          <div className="rounded-full bg-neutral-500 w-6 h-6" />
          <div className="h-5 w-10 bg-neutral-500" />
          <div className="h-5 w-full max-w-[300px]  bg-neutral-500" />
        </div>
      );
    }
    if (loading) {
      return Array(10).fill("").map(renderSearchLoading);
    }
    if (!suggestion.length) {
      return (
        <MyText
          variant="paragraph-md"
          textClass="text-center py-5"
          color="text-neutral-300"
        >
          Data tidak ditemukan
        </MyText>
      );
    }

    function render(props: StockType.StockList.IndexItem) {
      return (
        <ListGroup.Item key={props?.id} onClick={() => onClickEmiten(props)}>
          <div className="rounded-full w-6 h-6 overflow-hidden">
            {props.logo_url !== "-" && (
              <Image src={props.logo_url} alt="" width={24} height={24} />
            )}
          </div>
          <MyText
            variant="paragraph-md"
            color="text-primary-300"
            textClass="mx-2 uppercase"
          >
            {props?.code}
          </MyText>
          <MyText variant="paragraph-md">{props?.name}</MyText>
        </ListGroup.Item>
      );
    }
    return suggestion.map(render);
  }, [loading, onClickEmiten, suggestion]);

  const renderSearchInput = useMemo(() => {
    return (
      <>
        <section
          id="search-stock-compare"
          className="w-[400px] relative"
          ref={containerRef}
        >
          <MySearchInput
            ref={searchRef}
            size="small"
            placeholder="Search emiten"
            onChange={onSearch}
            showReset={showReset}
            handleReset={resetSearch}
            onFocus={onFocusSearch}
          />
          <div className="absolute top-[100%] w-full z-20">
            {showSearch && <ListGroup>{renderSuggestion}</ListGroup>}
          </div>
        </section>
        {renderSelectedEmitenList}
      </>
    );
  }, [
    containerRef,
    onFocusSearch,
    onSearch,
    renderSelectedEmitenList,
    renderSuggestion,
    resetSearch,
    searchRef,
    showReset,
    showSearch,
  ]);

  const renderTab = useCallback(
    ({ column, title }: Table<ColumnItemValue>, index: number) => ({
      title,
      children: (
        <CompareTable
          column={column}
          data={score}
          onAddMetrics={() => onClickEdit(index)}
        />
      ),
    }),
    [onClickEdit, score]
  );

  return (
    <div>
      {withCompareChart && renderSearchInput}
      {withCompareChart && (
        <section
          id="compare-chart"
          className="border border-neutral-600 rounded-[12px] h-fit my-6"
        >
          <div className="p-4">
            <MyText variant="heading-md">Price Performance History</MyText>
          </div>
          <MyComparePriceChart
            data={priceCompare}
            timeFrame={timeFilter}
            onPressFilter={onChangeTimeFilter}
          />
        </section>
      )}
      <div className="border border-neutral-600 rounded-[12px]">
        <section
          id="compare-table-header"
          className="border-b border-neutral-700 p-4"
        >
          <div className="flex flex-row justify-between items-center">
            <MyText textClass="mr-auto" variant="heading-md">
              {title}
            </MyText>
            <button
              className="flex items-center justify-center p-2 mr-2"
              onClick={onClickTrash}
            >
              <MyIcon name="trash" size={20} fill="primary-300" />
            </button>
            <MyButton
              size="small"
              variant="teriary"
              onClick={() => addViewRef.current?.show()}
            >
              <MyIcon
                name="plus"
                width={12}
                height={12}
                fill={getTwColor("primary-300")}
              />
              Add View
            </MyButton>
            <MyButton size="small" variant="secondary" containerStyle="ml-4">
              Export
              <MyIcon
                name="chevron-down"
                width={12}
                height={12}
                fill={getTwColor("primary-300")}
              />
            </MyButton>
          </div>
          {!withCompareChart && <div className="mt-4">{renderSearchInput}</div>}
        </section>
        <MyTabs
          className='[&_[role="tabpanel"]]:py-0 [&_[role="tabpanel"]]:mt-[-6px]'
          data={tables.map(renderTab)}
          onActiveTabChange={onChangeTab}
          tabIndex={activeIndex}
        />
      </div>
      <MatrixModal ref={metricModalRef} onSaveLocalMetrics={onSaveMetrics} />
      <CompareAddViewModal ref={addViewRef} onAddView={onAddView} />
      <DeleteModal ref={deleteModalRef} onDelete={onDeleteView} />
    </div>
  );
};

export default MyStockCompare;
