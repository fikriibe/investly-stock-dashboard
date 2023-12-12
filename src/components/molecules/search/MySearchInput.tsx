import React, { forwardRef } from "react";
import {
  MyButton,
  MyIcon,
  MyTextInput,
  MyTextInputProps,
} from "@components/atoms";

interface MySearchInputProps extends MyTextInputProps {
  showReset?: boolean;
  onReset?: () => void;
}

const MySearchInput = forwardRef<HTMLInputElement, MySearchInputProps>(
  ({ showReset, onReset, ...props }, ref) => {
    return (
      <div className="relative">
        <MyTextInput {...props} ref={ref} icon={"search"} />
        {showReset && (
          <MyButton
            variant="link"
            color="primary"
            size="small"
            onClick={onReset}
            isIcon
            data-testid="reset-button"
            className="absolute right-0 top-1/2 -translate-y-1/2"
          >
            <MyIcon name="times-circle" fill="neutral-100" size={16} />
          </MyButton>
        )}
      </div>
    );
  }
);

MySearchInput.displayName = "MySearchInput";

export default MySearchInput;
