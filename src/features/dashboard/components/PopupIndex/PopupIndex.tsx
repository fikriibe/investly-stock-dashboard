import { MyButton, MyText } from "@components/atoms";
import { MySearchInput } from "@components/molecules";
import React, { FC, useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import { debounce } from "lodash";
import { Spinner } from "flowbite-react";
import IndexAddItem from "./components/IndexAddItem";
import { usePopupIndex } from "@features/dashboard/hooks";
import { useClickOutside } from "src/hooks/useClickOutside";

interface FormData {
  searchIndex: string;
}

interface PopupIndexProps {
  className?: string;
  onCancel?: () => void;
}

const PopupIndex: FC<PopupIndexProps> = ({ className, onCancel }) => {
  const {
    actionItemIndex,
    saveAddedIndex,
    getStateSelected,
    isButtonSaveValid,
    setKeyword,
    searchIndexResult,
    isFetching,
    keyword,
  } = usePopupIndex({
    closePopup: onCancel,
  });
  const {
    register,
    watch,
    reset,
    formState: { isDirty },
  } = useForm<FormData>({
    defaultValues: { searchIndex: "" },
  });

  const { componentRef } = useClickOutside(onCancel);

  const searchContent = useMemo(() => {
    if (isFetching) {
      return (
        <div className="w-full items-center flex justify-center py-3">
          <Spinner data-testid="spinner-button" color="purple" size="md" />;
        </div>
      );
    }
    if (!!searchIndexResult?.data.length) {
      return (
        <div className="flex flex-col gap-3 w-full border-b border-neutral-600 py-4">
          {searchIndexResult?.data.map(({ name, code, id }, idx) => {
            const isSelected = getStateSelected(code);
            return (
              <IndexAddItem
                key={idx}
                code={code}
                name={name}
                id={id}
                onAdd={actionItemIndex}
                isSelected={isSelected}
              />
            );
          })}
        </div>
      );
    }
    if (!searchIndexResult?.data.length && keyword && !isFetching) {
      return (
        <MyText
          variant="special-md"
          containerStyle="py-4 border-b border-neutral-600"
        >
          ⚠️ Index not found. Please check the name and try again.
        </MyText>
      );
    }
    return <></>;
  }, [
    isFetching,
    searchIndexResult?.data,
    keyword,
    getStateSelected,
    actionItemIndex,
  ]);

  const onReset = (e: React.MouseEvent) => {
    e.stopPropagation();
    reset();
  };

  useEffect(() => {
    const debouncedCb = debounce((formValue) => {
      if (formValue["searchIndex"]) {
        setKeyword(formValue["searchIndex"]);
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
      className={`p-4 max-w-[372px] w-full h-fit rounded-xl bg-neutral-700 shadow-2xl drop-shadow-2xl ${className}`}
    >
      <MyText variant="heading-md" containerStyle="mb-3">
        Add Index
      </MyText>
      <MySearchInput
        placeholder="Search here"
        handleReset={onReset}
        {...register("searchIndex")}
        showReset={isDirty}
      />
      {searchContent}
      <div className="grid grid-cols-4 w-full justify-end gap-2 mt-6">
        <div className="col-start-3 self-end items-end">
          <MyButton
            variant="secondary"
            color="error"
            size="small"
            isFull
            onClick={onCancel}
          >
            Cancel
          </MyButton>
        </div>
        <MyButton
          variant="primary"
          disabled={!isButtonSaveValid}
          onClick={saveAddedIndex}
          size="small"
          isFull
        >
          Save
        </MyButton>
      </div>
    </div>
  );
};

export default PopupIndex;
