import React, { FC, useMemo, useCallback } from "react";
import { NewsCard } from "..";
import { MyButton, MyText } from "@components/atoms";
import { useRouter } from "next/navigation";
import { ROUTES } from "src/routes";
import { NewsServiceType } from "@infra/services/news/type";
import NewsSkeleton from "./components/NewsSkeleton";

interface NewsListProps {
  className?: string;
  showButton?: boolean;
  news?: NewsServiceType.NewsList.Response["data"];
  isLoading?: boolean;
}

const NewsList: FC<NewsListProps> = ({
  news,
  className,
  showButton = true,
  isLoading = false,
}) => {
  const router = useRouter();
  const navigateToNews = useCallback(() => {
    router.push(ROUTES.NEWS_LIST);
  }, [router]);

  const renderButton = useMemo(() => {
    if (showButton) {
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
  }, [showButton, navigateToNews]);

  const renderContent = useMemo(() => {
    if (isLoading) {
      return Array.from(Array.from({ length: 10 }, (_, index) => index)).map(
        (_item, idx) => <NewsSkeleton key={idx} />
      );
    }
    return news?.map(({ ...item }, idx) => (
      <NewsCard key={idx} className="mb-4" {...item} />
    ));
  }, [isLoading, news]);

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
