import { API_URL } from "@infra/config";
import { watchListService } from "@infra/services";
import { useQueryClient } from "@tanstack/react-query";
import { useCallback } from "react";
import { toast } from "react-toastify";

export default function useWatchlist(
  onSuccess?: () => void,
  onSettled?: () => void
) {
  const queryClient = useQueryClient();
  const { isLoading: loadingSaveWatchlist, mutate } =
    watchListService.addRemoveWatchlist.mutation();

  const addOrRemoveIndex = useCallback(
    (stock_code: string, type?: "add" | "remove") => {
      mutate(
        { stock_code },
        {
          onSuccess: (data) => {
            const watchListKey = `Q_${API_URL}_watch-list`;
            toast.success(
              `${data.data.code} ${
                type === "add" ? "added to" : "removed from"
              } watchlist`
            );
            queryClient.invalidateQueries([watchListKey]);
            onSuccess?.();
          },
          onSettled: () => {
            onSettled?.();
          },
        }
      );
    },
    [mutate, queryClient, onSuccess, onSettled]
  );
  return {
    loadingSaveWatchlist,
    addOrRemoveIndex,
  };
}
