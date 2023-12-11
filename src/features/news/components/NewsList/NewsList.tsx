import React, { FC, useMemo, useCallback } from "react";
import { NewsCard } from "..";
import { MyButton, MyText } from "@components/atoms";
import { useRouter } from "next/navigation";
import { ROUTES } from "src/routes";
import { NewsServiceType } from "@infra/services/news/type";
import NewsSkeleton from "./components/NewsSkeleton";
import { MyEmptyList } from "@components/molecules";

interface NewsListProps {
  className?: string;
  showButton?: boolean;
  news?: NewsServiceType.NewsList.Response["data"];
  isLoading?: boolean;
  onRefresh?: () => void;
}

const NewsList: FC<NewsListProps> = ({
  news,
  className,
  showButton = true,
  isLoading = false,
  onRefresh,
}) => {
  const router = useRouter();
  const navigateToNews = useCallback(() => {
    router.push(ROUTES.NEWS_LIST);
  }, [router]);

  const renderButton = useMemo(() => {
    if (showButton && !!news?.length) {
      return (
        <MyButton
          onClick={navigateToNews}
          type="button"
          color="primary"
          variant="teriary"
          size="small"
        >
          Load More News
        </MyButton>
      );
    }
    return <></>;
  }, [showButton, news?.length, navigateToNews]);

  const renderContent = useMemo(() => {
    if (isLoading) {
      return Array.from(Array.from({ length: 10 }, (_, index) => index)).map(
        (_item, idx) => <NewsSkeleton key={idx} />
      );
    }
    if (!isLoading && !news?.length) {
      return (
        <div className="w-full max-h-80 h-80 border items-center justify-center flex border-neutral-700 rounded-lg">
          <MyEmptyList onRefresh={onRefresh} />
        </div>
      );
    }
    return news?.map(({ ...item }, idx) => (
      <NewsCard key={idx} className="mb-4" {...item} />
    ));
  }, [isLoading, news, onRefresh]);

  return (
    <div className={`w-full ${className}`}>
      <MyText containerStyle="mb-4" variant="heading-lg">
        Top News
      </MyText>
      {renderContent}
      <div className="flex items-center w-full justify-center mt-8">
        {renderButton}
      </div>
    </div>
  );
};

export default NewsList;
