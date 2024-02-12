import { MySearchInput, MyTabs } from "@components/molecules";
import EmitenTags from "@features/detail-stock/components/emiten-tags";
import React, { useCallback, useMemo } from "react";
import { chartColor, getTwColor } from "@utils/color";
import useCompare from "@features/detail-stock/hooks/useCompare";
import { MyButton, MyIcon, MyText } from "@components/atoms";
import ComparePriceChart from "@features/detail-stock/components/compare-price-chart";
import { useRouter } from "next/router";
import useCompareStockSearch from "@features/detail-stock/hooks/useCompareStockSearch";
import { ListGroup } from "flowbite-react";
import { StockType } from "@infra/services/stock/type";
import Image from "next/image";
import CompareTable from "@features/detail-stock/components/compare-table";

const CompareSection = () => {
  const { query } = useRouter();
  const code = query.code as string;
  const {
    emiten,
    priceCompare,
    timeFilter,
    onClickEmitenTags,
    onChangeTimeFilter,
    setEmiten,
    onSaveComparison,
  } = useCompare({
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

  const onClickEmiten = useCallback(
    (emiten: StockType.StockList.IndexItem) => {
      setEmiten((prev) => {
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
            <Image src={props?.logo_url} alt="" width={24} height={24} />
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

  return (
    <div>
      <div className="w-[400px] relative" ref={containerRef}>
        <MySearchInput
          ref={searchRef}
          size="small"
          placeholder="Search emiten"
          onChange={onSearch}
          showReset={showReset}
          handleReset={resetSearch}
          onFocus={onFocusSearch}
        />
        <div className="absolute top-[100%] w-full">
          {showSearch && <ListGroup>{renderSuggestion}</ListGroup>}
        </div>
      </div>

      <div
        id="selected-emiten-list"
        className="flex flex-row gap-2 mt-3 mb-6 flex-wrap"
      >
        {emiten.map(({ id, code, name }, idx) => (
          <EmitenTags
            key={id}
            code={code}
            name={name}
            color={chartColor[idx]}
            onClick={onClickEmitenTags}
          />
        ))}
      </div>
      <div className="border border-neutral-600 rounded-[12px] h-fit">
        <div className="p-4">
          <MyText variant="heading-md">Price Performance History</MyText>
        </div>
        <ComparePriceChart
          data={priceCompare}
          timeFrame={timeFilter}
          onPressFilter={onChangeTimeFilter}
        />
      </div>
      <div className="border border-neutral-600 rounded-[12px] mt-6">
        <div className="border-b border-neutral-600 flex items-center gap-2 p-4">
          <MyText textClass="mr-auto" variant="heading-md">
            Summary Table
          </MyText>
          <MyButton size="small" variant="teriary">
            <MyIcon
              name="plus"
              width={12}
              height={12}
              fill={getTwColor("primary-300")}
            />
            Add View
          </MyButton>
          <MyButton size="small" variant="secondary">
            Export
            <MyIcon
              name="chevron-down"
              width={12}
              height={12}
              fill={getTwColor("primary-300")}
            />
          </MyButton>
        </div>
        <MyTabs
          className='[&_[role="tabpanel"]]:py-0 [&_[role="tabpanel"]]:mt-[-6px]'
          data={[
            { title: "Market View", children: <CompareTable /> },
            { title: "Risk", children: <CompareTable /> },
            { title: "Efficiency", children: <CompareTable /> },
          ]}
        />
      </div>
    </div>
  );
};

export default CompareSection;
