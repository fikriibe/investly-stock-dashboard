import { Typograhpy } from "@utils/contants";
import { useRef } from "react";
import { MyText } from "../MyText";

interface Props<T> {
  options: { value: T; label: string }[];
  value?: T;
  onChange?: (val: T) => void;
  type?: "form" | "rounded";
  label?: string;
  containerStyle?: string;
}

function MySelect<T extends string>({
  options,
  value,
  onChange,
  type,
  label,
  containerStyle,
}: Props<T>) {
  const selectRef = useRef<HTMLSelectElement>(null);
  const style =
    type === "form"
      ? "rounded-md bg-neutral-700 text-white h-full pl-3 pr-7 border-neutral-600"
      : "rounded-full bg-surface text-white h-full pl-3 pr-7";
  return (
    <>
      {label && (
        <MyText variant="label-xs" containerStyle="mb-2">
          {label}
        </MyText>
      )}
      <select
        ref={selectRef}
        value={value}
        onChange={(e) => onChange?.(selectRef.current?.value as T)}
        className={`${style} ${Typograhpy["button-sm"]} ${containerStyle}`}
      >
        {options.map(({ value, label }) => (
          <option value={value} key={value}>
            {label}
          </option>
        ))}
      </select>
    </>
  );
}

export default MySelect;
