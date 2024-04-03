import React, { FC, useCallback, useState } from "react";
import { Datepicker, DatepickerProps } from "flowbite-react";
import { datePickerThemes } from "./config";
import { MyIcon, MyText } from "@components/atoms";
import { shortMonth } from "@utils/dateFormat";

interface Props extends DatepickerProps {
  onChangeDate?: (date: Date) => void;
}

const MyDatePicker: FC<Props> = ({ onChangeDate, ...props }) => {
  const [show, setShow] = useState(false);
  const [selectedDate, setSelectedDate] = useState(
    shortMonth(String(new Date()))
  );
  const handleChangeDate = useCallback(
    (date: Date) => {
      onChangeDate?.(date);
      setSelectedDate(shortMonth(String(date)));
      setShow(false);
    },
    [onChangeDate]
  );
  return (
    <div>
      <button
        type="button"
        className="w-fit h-8 rounded-full flex items-center gap-2 px-4 border border-neutral-700"
        onClick={() => setShow((prev) => !prev)}
      >
        <MyText variant="button-sm">{selectedDate}</MyText>
        <MyIcon name="chevron-down" size={12} fill="neutral-100" />
      </button>
      {show && (
        <div className="absolute z-10">
          <Datepicker
            {...props}
            theme={datePickerThemes}
            onSelectedDateChanged={handleChangeDate}
            inline
          />
        </div>
      )}
    </div>
  );
};

export default MyDatePicker;
