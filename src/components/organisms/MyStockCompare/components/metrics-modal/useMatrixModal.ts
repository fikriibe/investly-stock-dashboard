import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Column } from "../compare-table";
import { isEqual, includes } from "lodash";
import { StockType } from "@infra/services/stock/type";
import { stockService } from "@infra/services";
import { useDebounce } from "@hooks/useDebounce";

export type Table<T> = {
  title: string;
  column: Column<T>[];
};

export type ListMatrixTab = { title: string; matrix: StockType.Matrix[] };

export function useMatrixModal(initialMatrix?: StockType.Matrix[]) {
  const [selected, setSelected] = useState<StockType.Matrix[]>([]);
  const initial = useRef<StockType.Matrix[]>();
  const isButtonDisabled = isEqual(selected, initial.current);

  const {
    refetch: fetchDictMatrix,
    data: dictMatrix,
    isLoading,
  } = stockService.listMatrixDictByGroup.query({}, { enabled: false });

  const listMatrix = useMemo(() => {
    if (!!Object.keys(dictMatrix?.data ?? {}).length) {
      const transformed = [];
      for (const key in dictMatrix?.data) {
        const section = {} as ListMatrixTab;
        section.title = key;
        section.matrix = dictMatrix?.data[key];
        transformed.push(section);
      }
      return transformed;
    }
    return [];
  }, [dictMatrix?.data]);

  const resetSelected = useCallback(() => {
    setSelected([]);
  }, []);

  const onClickMetric = useCallback(
    (metric: StockType.Matrix) => {
      setSelected((prev) => {
        if (!includes(selected, metric)) {
          return prev;
        }
        return prev.filter((item) => item?.code !== metric?.code);
      });
    },
    [selected]
  );

  const onClickMetricBox = useCallback(
    (metric: StockType.Matrix) => {
      setSelected((prev) => {
        const isExist = !!selected.filter((item) => item.code === metric.code)
          .length;
        if (isExist) {
          return prev.filter((item) => item?.code !== metric?.code);
        }
        return [...prev, metric];
      });
    },
    [selected]
  );

  useEffect(() => {
    if (initialMatrix) {
      setSelected(initialMatrix);
    }
  }, [initialMatrix]);

  return {
    isButtonDisabled,
    isLoading,
    selected,
    listMatrix,
    fetchDictMatrix,
    resetSelected,
    setSelected,
    onClickMetric,
    onClickMetricBox,
  };
}
