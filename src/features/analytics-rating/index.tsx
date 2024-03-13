import { MyBreadCrumbs, MyPagination } from "@components/molecules";
import AnalysisRatingList from "./components/list";
import { stockService } from "@infra/services";
import usePrev from "src/hooks/usePrev";
import { useRouter } from "next/router";

const BREAD_CRUMBS = [
  {
    title: "Analysis Rating",
    path: "",
  },
];

const AnalysisRatingFeature = () => {
  const { query, replace, pathname } = useRouter();
  const page = Number((query.page as string) || 1);
  const { data, isLoading, isError, refetch } =
    stockService.consensusOverview.query({
      perpage: 50,
      page: page,
    });

  const lastPage = usePrev(
    data?.meta.last_page,
    (val) => typeof val === "number"
  );

  return (
    <div className="max-w-3xl mx-auto mb-[60px]">
      <MyBreadCrumbs breadcrumbs={BREAD_CRUMBS} className="my-6" />
      <div className="my-4">
        <AnalysisRatingList
          data={data?.data ?? []}
          isLoading={isLoading}
          isError={isError}
          refetch={refetch}
        />
      </div>
      <MyPagination
        totalPages={lastPage || 1}
        currentPage={page}
        onPageChange={(newPage) =>
          replace({
            pathname,
            query: { ...query, page: newPage },
          })
        }
      />
    </div>
  );
};

export default AnalysisRatingFeature;
