import { Checkbox, CheckboxProps } from "flowbite-react";
import React, { FC } from "react";
import { CheckboxSize, EnumSize } from "./config";

type Props = CheckboxProps & {
  size?: CheckboxSize;
};

const MyCheckbox: FC<Props> = ({ size, ...props }) => {
  return (
    <Checkbox
      {...props}
      className={`form-checkbox rounded-md text-primary-300 bg-neutral-700 ${
        EnumSize[size ?? "small"]
      }`}
    />
  );
};

export default MyCheckbox;
