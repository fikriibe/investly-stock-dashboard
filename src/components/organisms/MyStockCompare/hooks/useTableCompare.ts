import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ColumnItemValue,
  KeyMatrix,
  renderColumn,
  tableEfficiency,
  tableMarketView,
  tableRisk,
} from "../config";
import { StockType } from "@infra/services/stock/type";
import { useRouter } from "next/router";
import { stockService } from "@infra/services";
import { MetricModalHandler } from "../components/metrics-modal/MatrixModal";
import { toast } from "react-toastify";

export function useTableCompare(compares: StockType.StockList.IndexItem[]) {
  //#region states
  const metricModalRef = useRef<MetricModalHandler>(null);
  const { query } = useRouter();
  const code = query?.code as string;

  const createParams = useRef<string>("");
  const [score, setScore] = useState<ColumnItemValue[]>([]);
  const [tables, setTables] = useState([
    tableMarketView,
    tableRisk,
    tableEfficiency,
  ]);
  const [activeTabIndex, setActiveTabIndex] = useState<number>(0);

  const selectedView = useMemo(() => {
    return tables[activeTabIndex];
  }, [activeTabIndex, tables]);

  //#endregion

  //#region fetching, mutation
  const { mutate: fetchScore } = stockService.viewMatrixScore.mutation({});

  const onSuccessGetView = useCallback(
    (views: StockType.MatrixView[]) => {
      const tables = views.map(({ title, matrices, id }) => {
        fetchScore(
          { viewId: id, code },
          {
            onSuccess: ({ data }) => {
              const transformedData: ColumnItemValue[] = [];
              data.forEach((entry) => {
                const matrixCode = entry.matrix.code as KeyMatrix;
                Object.keys(entry.score).forEach((emitenCode) => {
                  const existingEntry = transformedData.find(
                    (item) => item.code === emitenCode
                  );
                  if (existingEntry) {
                    existingEntry[matrixCode] = entry.score[emitenCode];
                  } else {
                    const newEntry = {
                      code: emitenCode,
                    } as ColumnItemValue;
                    newEntry[matrixCode] = entry.score[emitenCode];
                    transformedData.push(newEntry);
                  }
                });
              });
              setScore(transformedData);
            },
          }
        );
        const columns = matrices.map((item) => {
          return renderColumn(item);
        });
        return {
          title,
          id,
          column: columns,
        };
      });
      setTables((prev) => {
        const newTable = [...prev, ...tables];
        if (newTable.length === prev.length) {
          return prev;
        }
        return newTable;
      });
    },
    [code, fetchScore]
  );

  const { refetch: fetchAllView } =
    stockService.comparisonGetAllMatrixView.query(
      { code },
      {
        enabled: false,
        onSuccess: (data) => {
          onSuccessGetView(data.data);
        },
      }
    );

  const { mutateAsync: createView } =
    stockService.comparisonCreateMatrixView.mutation({
      onSuccess: () => {
        fetchAllView();
        toast.success("View created successfully");
      },
    });

  //#endregion

  //#region controller
  const onAddView = useCallback((title: string) => {
    createParams.current = title;
    metricModalRef.current?.show(title);
  }, []);

  const onSaveMetrics = useCallback(
    (listMatrix: StockType.Matrix[]) => {
      createView({
        title: createParams.current,
        code,
        matrices: listMatrix.map((item) => item.code),
      });
    },
    [code, createView]
  );

  //#endregion

  useEffect(() => {
    if (code) {
      fetchAllView();
    }
  }, [code, fetchAllView]);

  return {
    tables,
    score,
    setActiveTabIndex,
    selectedView,
    metricModalRef,
    onSaveMetrics,
    onAddView,
  };
}
