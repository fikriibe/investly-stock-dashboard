import { MyButton, MyText } from "@components/atoms";
import { MySearchInput } from "@components/molecules";
import React, { FC, useEffect } from "react";
import { useForm } from "react-hook-form";
import { debounce } from "lodash";

interface FormData {
  searchIndex: string;
}

interface IndexEditCardProps {
  className?: string;
  // TODO: CHANGE INDEXES TYPE
  indexes?: any[];
  onCancel?: () => void;
  onDebounce?: (index: string) => void;
}

const IndexEditCard: FC<IndexEditCardProps> = ({
  className,
  onCancel,
  onDebounce,
}) => {
  const {
    register,
    watch,
    reset,
    formState: { isDirty },
  } = useForm<FormData>({
    defaultValues: { searchIndex: "" },
  });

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
        <MyButton variant="primary" disabled size="small" isFull>
          Save
        </MyButton>
      </div>
    </div>
  );
};

export default IndexEditCard;
