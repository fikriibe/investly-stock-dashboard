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
import { storage } from "@infra/libs/storage/localPersist";
import { getTwColor } from "@utils/color";
import { myTextInputLabelTheme, myTextInputTheme } from "./config";

type Size = "large" | "medium" | "small";

type IconProps = SVGProps<SVGElement>;

export interface MyTextInputProps
  extends Omit<TextInputProps, "icon" | "rightIcon" | "size" | "color"> {
  label?: ReactNode;
  icon?: IconName | FC<IconProps>;
  rightIcon?: IconName | FC<IconProps>;
  size?: Size;
  errorText?: string;
  color?: "gray" | "failure" | "success";
}

const labelSize: Record<Size, string> = {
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
      ...props
    },
    ref
  ) {
    const renderIcon = useCallback((_icon: MyTextInputProps["icon"]) => {
      if (!_icon) {
        return undefined;
      }
      return function callback(props: IconProps) {
        if (typeof _icon === "string") {
          const isDark = storage.get("THEME") === "dark";
          return (
            <MyIcon
              name={_icon}
              height={20}
              width={20}
              fill={getTwColor(`neutral-${isDark ? "400" : "500"} `)}
            />
          );
        }
        return _icon(props);
      };
    }, []);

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
          <span className="text-[12px] leading-[18px]">{helperText}</span>
        ) : undefined,
      };
    }, [color, errorText, helperText]);

    return (
      <div className="gap-2 flex flex-col">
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
