import React, { FC, useCallback } from "react";
import { Datepicker } from "flowbite-react";
import { datePickerThemes } from "./config";

type Props = {
  onChangeDate?: (date: Date) => void;
};

const MyDatePicker: FC<Props> = ({ onChangeDate }) => {
  const handleChangeDate = useCallback(
    (date: Date) => {
      onChangeDate?.(date);
    },
    [onChangeDate]
  );
  return (
    <Datepicker
      theme={datePickerThemes}
      onSelectedDateChanged={handleChangeDate}
      id="datepicker"
    />
  );
};

export default MyDatePicker;
