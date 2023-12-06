import {
  ButtonSize,
  MyButton,
  MyIcon,
  MyTextInput,
  MyTextInputProps,
} from "@components/atoms";
import { forwardRef, useState } from "react";

interface Props extends Omit<MyTextInputProps, "rightIcon"> {
  initialShowPass?: boolean;
}

const MyTextInputPassword = forwardRef<HTMLInputElement, Props>(
  function Component({ initialShowPass = false, type, ...props }, ref) {
    const [show, setShow] = useState(initialShowPass);
    return (
      <div className="relative">
        <MyTextInput
          {...props}
          type={!show ? "password" : type}
          ref={ref}
          isRightIconButton
          rightIcon={({ fontSize, ...propsIcon }) => (
            <MyButton
              type="button"
              data-testid="button-visible"
              isIcon
              variant="link"
              size={fontSize as ButtonSize}
              onClick={() => {
                setShow((prev) => !prev);
              }}
            >
              <MyIcon {...propsIcon} name={show ? "eye-slash" : "eye"} />
            </MyButton>
          )}
        />
      </div>
    );
  }
);

export default MyTextInputPassword;
