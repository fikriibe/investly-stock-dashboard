import { Typograhpy } from "@utils/contants";
import { useRef } from "react";

interface Props<T> {
  options: { value: T; label: string }[];
  value?: T;
  onChange?: (val: T) => void;
}

function FinancialSelect<T extends string>({
  options,
  value,
  onChange,
}: Props<T>) {
  const selectRef = useRef<HTMLSelectElement>(null);
  return (
    <select
      ref={selectRef}
      value={value}
      onChange={(e) => onChange?.(selectRef.current?.value as T)}
      className={`rounded-full bg-surface text-white h-full pl-3 pr-7 ${Typograhpy["button-sm"]}`}
    >
      {options.map(({ value, label }) => (
        <option value={value} key={value}>
          {label}
        </option>
      ))}
    </select>
  );
}

export default FinancialSelect;
