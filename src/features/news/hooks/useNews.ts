import { newsService } from "@infra/services";
import { NewsServiceType } from "@infra/services/news/type";
import { useCallback, useMemo, useState } from "react";

export default function useNews() {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalPage, setTotalPage] = useState<number>(1);
  const params = useMemo<NewsServiceType.NewsList.Request>(() => {
    return {
      order_by: "date",
      page: currentPage,
      perpage: 10,
      sort: "desc",
    };
  }, [currentPage]);
  const { data, isLoading, refetch } = newsService.newsList.query(params, {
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
