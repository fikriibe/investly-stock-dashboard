import { MyTableColumn } from "@components/molecules/table/config";
import { FC } from "react";

type CompactTableParams<T> = {
  selector: (item: T) => number | undefined;
  renderCell: FC<number>;
  disableSort?: boolean;
};

export function generateColumnNumber<T>({
  selector,
  renderCell,
  ...params
}: Omit<MyTableColumn<T>, "renderCell" | "onSort"> &
  CompactTableParams<T>): MyTableColumn<T> {
  const { disableSort, ...rest } = params;
  return {
    ...rest,
    onSort: disableSort
      ? undefined
      : (arr) => arr.sort((a, b) => (selector(a) || 0) - (selector(b) || 0)),
    renderCell: (item) => {
      const val = selector(item);
      if (!val) {
        return <span className="text-neutral-500">-</span>;
      }
      return renderCell(val);
    },
  };
}
