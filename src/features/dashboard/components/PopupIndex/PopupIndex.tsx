import { MyButton, MyText } from "@components/atoms";
import { MySearchInput } from "@components/molecules";
import React, { FC, useEffect, useMemo, useState, useCallback } from "react";
import { useForm } from "react-hook-form";
import { debounce } from "lodash";
import { Spinner } from "flowbite-react";
import IndexAddItem from "./components/IndexAddItem";

interface FormData {
  searchIndex: string;
}

interface PopupIndexProps {
  className?: string;
  // TODO: CHANGE INDEXES TYPE
  searchedIndexes?: any[];
  isLoading?: boolean;
  onCancel?: () => void;
  onDebounce?: (index: string) => void;
}

const PopupIndex: FC<PopupIndexProps> = ({
  className,
  isLoading,
  searchedIndexes,
  onCancel,
  onDebounce,
}) => {
  const {
    actionItemIndex,
    saveAddedIndex,
    getStateSelected,
    isButtonSaveValid,
  } = usePopupIndex();

  const {
    register,
    watch,
    reset,
    formState: { isDirty },
  } = useForm<FormData>({
    defaultValues: { searchIndex: "" },
  });

  const searchContent = useMemo(() => {
    if (isLoading) {
      return <Spinner data-testid="spinner-button" color="success" size="md" />;
    }
    if (!!searchedIndexes?.length) {
      return (
        <div className="flex flex-col gap-3 w-full border-b border-neutral-600 py-4">
          {searchedIndexes?.map(({ name, code, id }, idx) => {
            const isSelected = getStateSelected(id);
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
    return <></>;
  }, [isLoading, searchedIndexes, getStateSelected, actionItemIndex]);

  useEffect(() => {
    const debouncedCb = debounce((formValue) => {
      if (formValue["searchIndex"]) {
        onDebounce?.(formValue["searchIndex"]);
      }
    }, 1000);

    const subscription = watch(debouncedCb);

    return () => subscription.unsubscribe();
  }, [onDebounce, watch]);

  return (
    <div
      className={`p-4 max-w-[372px] w-full h-fit rounded-xl bg-neutral-700 shadow-2xl drop-shadow-2xl ${className}`}
    >
      <MyText variant="heading-md" containerStyle="mb-3">
        Add Index
      </MyText>
      <MySearchInput
        placeholder="Search here"
        onReset={() => reset()}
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

//HOOKS
function usePopupIndex() {
  const [selectedIndex, setSelectedIndex] = useState<string[]>([]);
  const saveAddedIndex = useCallback(() => {
    //TODO: CALL API SAVE INDEX
    console.log(selectedIndex);
  }, [selectedIndex]);

  const getStateSelected = useCallback(
    (id: string) => {
      return selectedIndex.includes(id);
    },
    [selectedIndex]
  );

  const actionItemIndex = useCallback(
    (id: string) => {
      if (getStateSelected(id)) {
        setSelectedIndex((prev) => prev.filter((item) => item !== id));
        return;
      }
      setSelectedIndex((prev) => [...prev, id]);
    },
    [getStateSelected]
  );

  const isButtonSaveValid = useMemo(
    () => !!selectedIndex.length,
    [selectedIndex.length]
  );

  return {
    isButtonSaveValid,
    actionItemIndex,
    saveAddedIndex,
    getStateSelected,
  };
}

export default PopupIndex;
