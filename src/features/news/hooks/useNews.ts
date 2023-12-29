import { newsService } from "@infra/services";
import { NewsServiceType } from "@infra/services/news/type";
import { useCallback, useMemo, useState } from "react";

export default function useNews({
  keyword,
  perpage,
  enabled,
}: {
  keyword?: string;
  perpage?: number;
  enabled?: boolean;
}) {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalPage, setTotalPage] = useState<number>(1);
  const params = useMemo<NewsServiceType.NewsList.Request>(() => {
    return {
      order_by: "date",
      page: currentPage,
      perpage: perpage ?? 10,
      sort: "desc",
      q: keyword,
    };
  }, [currentPage, keyword, perpage]);
  const { data, isLoading, refetch } = newsService.newsList.query(params, {
    enabled: enabled ?? true,
    onSuccess: (data) => {
      setTotalPage(data.meta.last_page);
    },
  });

  const handlePageChange = useCallback((page: number) => {
    setCurrentPage(page);
  }, []);

  return {
    data,
    isLoading,
    currentPage,
    handlePageChange,
    totalPage,
    refetch,
  };
}
