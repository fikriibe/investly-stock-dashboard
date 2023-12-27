import { Label, TextInput, TextInputProps } from "flowbite-react";
import {
  FC,
  ReactNode,
  SVGProps,
  forwardRef,
  useCallback,
  useMemo,
} from "react";
import { MyIcon } from "..";
import { IconName } from "../MyIcon/MyIcon";
import {
  MyTextInputSize,
  myTextInputLabelTheme,
  myTextInputTheme,
  textInputGeneratePropsIcon,
} from "./config";

type IconProps = SVGProps<SVGElement>;

export interface MyTextInputProps
  extends Omit<TextInputProps, "icon" | "rightIcon" | "size" | "color"> {
  label?: ReactNode;
  icon?: IconName | FC<IconProps>;
  rightIcon?: IconName | FC<IconProps>;
  isIconButton?: boolean;
  isRightIconButton?: boolean;
  size?: MyTextInputSize;
  errorText?: string;
  color?: "gray" | "failure" | "success";
}

const labelSize: Record<MyTextInputSize, string> = {
  large: "text-[16px] leading-[24px]",
  medium: "text-[14px] leading-[20px]",
  small: "text-[12px] leading-[18px]",
};

const MyTextInput = forwardRef<HTMLInputElement, MyTextInputProps>(
  function Component(
    {
      id,
      label,
      icon,
      rightIcon,
      size = "medium",
      className,
      disabled,
      helperText,
      errorText,
      color,
      isRightIconButton = false,
      isIconButton = false,
      ...props
    },
    ref
  ) {
    const renderIcon = useCallback(
      (_icon: MyTextInputProps["icon"]) => {
        if (!_icon) {
          return undefined;
        }
        return function callback() {
          const _props = textInputGeneratePropsIcon(size);
          if (typeof _icon === "string") {
            return <MyIcon {..._props} name={_icon} />;
          }
          return _icon(_props);
        };
      },
      [size]
    );

    const setClassIcon = useCallback(
      (where: "icon" | "right-icon", status: boolean) => {
        if (status) {
          return "";
        }
        return where;
      },
      []
    );

    const status = useMemo(() => {
      if (errorText) {
        return {
          color: "failure",
          helperText: (
            <span className="text-error-500 text-[12px] leading-[18px]">
              {errorText}
            </span>
          ),
        };
      }
      return {
        color: color || "gray",
        helperText: helperText ? (
          <span className="text-[12px] leading-[18px] text-neutral-500">
            {helperText}
          </span>
        ) : undefined,
      };
    }, [color, errorText, helperText]);

    return (
      <div
        className={`gap-2 flex flex-col group/input ${setClassIcon(
          "icon",
          isIconButton
        )} ${setClassIcon("right-icon", isRightIconButton)}`}
      >
        {label && (
          <Label
            className={`font-bold text-neutral-700 ${labelSize[size]}`}
            htmlFor={id}
            disabled={disabled}
            theme={myTextInputLabelTheme}
          >
            {label}
          </Label>
        )}
        <div>
          <TextInput
            {...props}
            ref={ref}
            id={id}
            theme={myTextInputTheme}
            className={className}
            sizing={size}
            disabled={disabled}
            color={status.color}
            helperText={status.helperText}
            icon={renderIcon(icon)}
            data-testid={id || "input"}
            rightIcon={renderIcon(rightIcon)}
          />
        </div>
      </div>
    );
  }
);

export default MyTextInput;
