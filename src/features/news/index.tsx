import React, { useMemo } from "react";
import { NewsList } from "./components";
import { MyBreadCrumbs, MyPagination } from "@components/molecules";
import { usePathname, useSearchParams } from "next/navigation";
import { useNews } from "./hooks";

const News = () => {
  const searchParams = useSearchParams();
  const stockCode = searchParams.get("stock");

  const crumbs = useMemo(() => {
    const defaultCrumbs = [
      {
        title: "News",
        path: "",
      },
    ];
    if (stockCode) {
      return [
        { title: stockCode, path: `/stock/${stockCode}` },
        ...defaultCrumbs,
      ];
    }
    return defaultCrumbs;
  }, [stockCode]);

  const { data, isLoading, currentPage, handlePageChange, totalPage } = useNews(
    { ...(stockCode ? { keyword: stockCode } : {}) }
  );

  return (
    <div className="min-h-screen max-w-[604px] self-center mx-auto py-6">
      <MyBreadCrumbs className="mb-6" breadcrumbs={crumbs} />
      <NewsList news={data?.data} showButton={false} isLoading={isLoading} />
      <div className="w-full flex justify-center items-center">
        <MyPagination
          totalPages={totalPage}
          currentPage={currentPage}
          onPageChange={handlePageChange}
        />
      </div>
    </div>
  );
};

export default News;
