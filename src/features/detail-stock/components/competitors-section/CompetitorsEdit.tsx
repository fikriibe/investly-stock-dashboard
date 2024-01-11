import { MyButton, MyCheckbox, MyText } from "@components/atoms";
import { MySearchInput } from "@components/molecules";
import useEditCompetitors from "@features/detail-stock/hooks/useEditCompetitors";
import { TWColor } from "@type/general";
import { debounce } from "lodash";
import Image from "next/image";
import React, { FC, useCallback, useEffect, useMemo, useRef } from "react";
import { useForm } from "react-hook-form";
import { useClickOutside } from "src/hooks/useClickOutside";

interface FormData {
  searchCompetitors: string;
}

type Props = {
  code: string;
  onClickOutSide?: () => void;
  initialSelected?: string[];
};

interface CompetitorsAddItemProp {
  code: string;
  name: string;
  logo?: string;
  isSelected?: boolean;
  onAdd?: (id: string) => void;
}

const CompetitorsEdit: FC<Props> = ({
  code,
  onClickOutSide,
  initialSelected,
}) => {
  const { componentRef } = useClickOutside(onClickOutSide);
  const prevCompetitors = useRef<string[]>(initialSelected ?? []);
  const {
    data,
    keyword,
    setSelectedCompetitors,
    getStateSelected,
    setKeyword,
    isLoadingStockList,
    isLoadingSave,
    isButtonSaveValid,
    selectedCompetitors,
    onAddTempCompetitors,
    onSaveUpdate,
  } = useEditCompetitors({
    code,
    onClose: onClickOutSide,
    prevCompetitors: prevCompetitors.current,
  });

  const {
    register,
    watch,
    reset,
    formState: { isDirty },
  } = useForm<FormData>({
    defaultValues: { searchCompetitors: "" },
  });

  const substitleColor: `text-${TWColor}` =
    selectedCompetitors?.length <= 4 ? "text-neutral-400" : "text-error-300";

  const onReset = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      reset();
    },
    [reset]
  );

  const content = useMemo(() => {
    if (!!data?.data?.length && !isLoadingStockList) {
      return data.data.map(({ code, name, logo_url }) => {
        const isSelected = getStateSelected(code);
        return (
          <CompetitorsAddItem
            code={code}
            key={code}
            name={name}
            logo={logo_url}
            isSelected={isSelected}
            onAdd={onAddTempCompetitors}
          />
        );
      });
    }
    if (isLoadingStockList) {
      return Array(10)
        .fill("")
        .map((_item, idx) => <LoadingItem key={idx} />);
    }
    if (keyword && !isLoadingStockList) {
      return (
        <MyText
          containerStyle="mt-4"
          variant="special-sm"
          color="text-warning-700"
        >
          Maaf pencarian tidak ditemukan, silahkan ganti kata kunci lain
        </MyText>
      );
    }
    return <></>;
  }, [
    data?.data,
    getStateSelected,
    isLoadingStockList,
    keyword,
    onAddTempCompetitors,
  ]);

  useEffect(() => {
    if (initialSelected) {
      setSelectedCompetitors(() => [...initialSelected]);
    }
  }, [initialSelected, setSelectedCompetitors]);

  useEffect(() => {
    const debouncedCb = debounce((formValue) => {
      if (formValue["searchCompetitors"]) {
        setKeyword(formValue["searchCompetitors"]);
      } else {
        setKeyword("");
      }
    }, 1000);

    const subscription = watch(debouncedCb);

    return () => subscription.unsubscribe();
  }, [setKeyword, watch]);

  return (
    <div
      ref={componentRef}
      className="absolute flex h-fit w-[432px] bg-neutral-700 right-0 z-10 shadow-2xl rounded-[12px] p-4 flex-col"
    >
      <MyText variant="heading-md">Edit Competitors</MyText>
      <MySearchInput
        size="small"
        placeholder="Search Competitor"
        className="my-3"
        handleReset={onReset}
        {...register("searchCompetitors")}
        showReset={isDirty}
      />
      <div>
        <MyText variant="heading-sm" color="text-neutral-300">
          Financial Sector
        </MyText>
        <MyText
          variant="special-xs"
          color={substitleColor}
          containerStyle="mb-1 mt-1"
        >
          Can only compare up to 4 stocks.
        </MyText>
        <div className="flex flex-col w-full h-[400px] overflow-y-auto">
          {content}
        </div>
        <div className="flex w-ful justify-end">
          <div className="flex flex-row gap-2 w-1/2">
            <MyButton
              onClick={onClickOutSide}
              type="button"
              variant="secondary"
              color="error"
              size="small"
              isFull
            >
              Cancel
            </MyButton>
            <MyButton
              disabled={!isButtonSaveValid}
              type="button"
              variant="primary"
              color="primary"
              size="small"
              isFull
              onClick={onSaveUpdate}
              isLoading={isLoadingSave}
            >
              Save
            </MyButton>
          </div>
        </div>
      </div>
    </div>
  );
};

//#region CHILD COMPONENT
const CompetitorsAddItem: FC<CompetitorsAddItemProp> = ({
  code,
  name,
  logo,
  isSelected,
  onAdd,
}) => {
  const handleAdd = useCallback(() => {
    onAdd?.(code);
  }, [code, onAdd]);
  return (
    <div className="flex flex-row justify-between items-center py-2 w-full pr-2">
      <div className="flex flex-row gap-2 items-center">
        <div className="flex rounded-full w-6 h-6 overflow-hidden bg-neutral-100">
          <Image
            src={logo ?? ""}
            alt={name}
            width={24}
            height={24}
            style={{ objectFit: "contain" }}
          />
        </div>
        <MyText variant="paragraph-md" color="text-primary-300">
          {code}
        </MyText>
        <MyText variant="paragraph-md" color="text-neutral-100">
          {name}
        </MyText>
      </div>
      <MyCheckbox checked={isSelected} onChange={handleAdd} />
    </div>
  );
};

const LoadingItem = () => {
  return (
    <div className="flex flex-row justify-between items-center py-2 w-full pr-1">
      <div className="flex flex-row gap-2 items-center">
        <div className="flex rounded-full w-6 h-6 overflow-hidden bg-neutral-100">
          <div className="h-6 w-6 rounded full bg-neutral-500 animate-pulse" />
        </div>
        <div className="h-4 w-10 rounded-lg bg-neutral-500 animate-pulse" />
        <div className="h-4 w-20 rounded-lg bg-neutral-500 animate-pulse" />
      </div>
    </div>
  );
};
//#endregion

export default CompetitorsEdit;
