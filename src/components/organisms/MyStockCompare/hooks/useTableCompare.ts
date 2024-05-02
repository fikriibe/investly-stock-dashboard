import { useCallback, useEffect, useRef, useState } from "react";
import {
  ColumnItemValue,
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
import { DeleteModalHandler } from "../components/delete-modal";

export function useTableCompare(compares: StockType.StockList.IndexItem[]) {
  //#region states
  const metricModalRef = useRef<MetricModalHandler>(null);
  const deleteModalRef = useRef<DeleteModalHandler>(null);
  const { query } = useRouter();
  const code = query?.code as string;

  const createUpdateParams = useRef<string>("");
  const [score, setScore] = useState<ColumnItemValue[]>([]);
  const [tables, setTables] = useState([
    tableMarketView,
    tableRisk,
    tableEfficiency,
  ]);
  const [isEdit, setisEdit] = useState<boolean>(false);
  const [activeIndex, setActiveIndex] = useState<number>(0);

  //#endregion

  //#region fetching, mutation
  const { mutate: fetchScore } = stockService.viewMatrixScore.mutation({});

  const onSuccessGetScore = useCallback(
    (data: StockType.MatrixScore.Response[]) => {
      const allItem = [];
      for (let i = 0; i < data.length; i++) {
        allItem.push(...data[i].data);
      }
      const transformedData: ColumnItemValue[] = [];
      allItem.forEach((entry) => {
        const matrixCode = entry.matrix.code;
        Object.keys(entry.score).forEach((emitenCode) => {
          const existingEntry = transformedData.findIndex(
            (item) => item.code === emitenCode
          );
          if (existingEntry !== -1) {
            transformedData[existingEntry][matrixCode] =
              entry.score[emitenCode];
          } else {
            const newEntry = {
              code: emitenCode,
              name:
                compares.find((item) => item.code === emitenCode)?.name ??
                emitenCode,
            } as ColumnItemValue;
            newEntry[matrixCode] = entry.score[emitenCode];
            transformedData.push(newEntry);
          }
        });
      });
      setScore(transformedData);
    },
    [compares]
  );

  const onSuccessGetView = useCallback(
    (views: StockType.MatrixView[]) => {
      const viewsId = views.map((item) => item.id);
      fetchScore(
        { code, viewId: viewsId },
        { onSuccess: (data) => onSuccessGetScore(data) }
      );
      const tables = views.map(({ title, matrices, id }) => {
        const columns = matrices.map((item) => {
          return renderColumn(item);
        });
        return {
          title,
          id,
          column: columns,
          matrix: matrices,
        };
      });
      setTables((prev) => {
        const existing = tables.filter((newData) =>
          prev.some((item) => item.id === newData.id)
        );
        if (existing.length > 0) {
          return prev;
        }
        return [...prev, ...tables];
      });
    },
    [code, fetchScore, onSuccessGetScore]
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

  const { mutate: updateView } = stockService.comparisonSaveMatrixView.mutation(
    {
      onSuccess: () => {
        fetchAllView();
        setisEdit(false);
        toast.success("View updated successfully");
      },
      onSettled: () => {
        createUpdateParams.current = "";
      },
    }
  );

  const { mutate: deleteView } = stockService.deleteView.mutation({
    onSuccess: ({}, { viewId }) => {
      setTables((prev) => prev.filter((item) => item.id !== viewId));
      setActiveIndex(0);
      fetchAllView();
      toast.success("View deleted successfully");
    },
  });

  //#endregion

  //#region controller
  const onAddView = useCallback((title: string) => {
    createUpdateParams.current = title;
    metricModalRef.current?.show(title);
  }, []);

  const onSaveMetrics = useCallback(
    (listMatrix: StockType.Matrix[]) => {
      if (!isEdit) {
        createView(
          {
            title: createUpdateParams.current,
            code,
            matrices: listMatrix.map((item) => item.code),
          },
          {
            onSettled: () => {
              createUpdateParams.current = "";
            },
          }
        );
        return;
      }
      updateView({
        code,
        viewId: createUpdateParams.current,
        matrices: listMatrix.map((item) => item.code),
      });
      return;
    },
    [code, createView, isEdit, updateView]
  );

  const onClickEdit = useCallback(
    (index: number) => {
      setisEdit(true);
      const selectedView = tables[index];
      createUpdateParams.current = selectedView.id;
      metricModalRef.current?.show(selectedView.title, selectedView?.matrix);
    },
    [tables]
  );

  const onChangeTab = (index: number) => {
    setActiveIndex(index);
  };

  const onClickTrash = useCallback(() => {
    deleteModalRef.current?.show();
  }, []);

  const onDeleteView = useCallback(() => {
    const selectedView = tables[activeIndex];
    deleteView({ code, viewId: selectedView.id });
  }, [activeIndex, code, deleteView, tables]);

  //#endregion

  useEffect(() => {
    if (code) {
      fetchAllView();
    }
  }, [code, fetchAllView]);

  return {
    tables,
    score,
    deleteModalRef,
    metricModalRef,
    setActiveIndex,
    activeIndex,
    onSaveMetrics,
    onAddView,
    onClickEdit,
    onChangeTab,
    onClickTrash,
    onDeleteView,
  };
}
