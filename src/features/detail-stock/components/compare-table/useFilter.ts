import { debounce } from "lodash";
import { useMemo, useState } from "react";
import { Column } from "./config";

export default function useFilterCompareTable<T>(
  columns: Column<T>[],
  data: T[]
) {
  const [filters, setFilters] = useState(Array(columns.length).fill(""));

  const dataFiltered = useMemo(
    () =>
      data.filter((item) => {
        return columns.every(({ search }, index) => {
          if (index === columns.length - 1) {
          }

          return search?.onFilter(filters[index], item) ?? true;
        });
      }),
    [columns, data, filters]
  );

  const onChangeFilter = useMemo(
    () =>
      debounce(
        (newFilter: string, filterIndex: number) =>
          setFilters((prev) =>
            prev.map((filter, index) =>
              filterIndex === index ? newFilter : filter
            )
          ),
        300
      ),
    []
  );

  return { dataFiltered, onChangeFilter };
}
