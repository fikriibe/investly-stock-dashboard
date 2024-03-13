import React, { FC, useCallback, useMemo } from "react";
import { MyBadge, MyText } from "@components/atoms";
import Image from "next/image";
import { findTimeDiff, shortMonth } from "@utils/dateFormat";
import { TWColor } from "@type/general";
import Link from "next/link";
import { NewsServiceType } from "@infra/services/news/type";
import { formatNumber } from "@utils/string";
import { useRouter } from "next/router";

interface NewsCardProps extends NewsServiceType.NewsItem {
  className?: string;
}

const NewsCard: FC<NewsCardProps> = ({
  title,
  desc,
  site_name,
  published_date,
  image,
  tag,
  className,
  link,
}) => {
  const router = useRouter();
  const onBadgeClick = useCallback(
    (
      code: string,
      type: "INDEX" | "STOCK",
      e?: React.MouseEvent<HTMLButtonElement>
    ) => {
      if (type === "STOCK") {
        e?.preventDefault();
        router.push(`/stock/${code}`);
      }
    },
    [router]
  );

  const renderTag = useMemo(() => {
    if (!!tag?.stock?.length) {
      return (
        <div className="flex flex-wrap items-center gap-y-1 gap-x-3 mt-4">
          {tag?.stock.map(({ code, change_percentage, Type }) => {
            const linkClass =
              Type === "INDEX"
                ? "pointer-events-none cursor-none"
                : "hover:transform hover:scale-105 ease-in-out duration-300 active:scale-100";
            const handleClick = (e?: React.MouseEvent<HTMLButtonElement>) =>
              onBadgeClick(code, Type, e);
            return (
              <MyBadge
                key={code}
                variant="secondary"
                color="neutral"
                onClick={handleClick}
              >
                <div
                  className={`flex flex-row items-center gap-2 ${linkClass}`}
                >
                  <MyText variant="heading-xs">{code}</MyText>{" "}
                  <MyText
                    variant="heading-xs"
                    color={formatValue(change_percentage).color}
                  >
                    {
                      formatValue(Number(formatNumber(change_percentage)))
                        .formatedValue
                    }
                  </MyText>
                </div>
              </MyBadge>
            );
          })}
        </div>
      );
    }
    return <></>;
  }, [onBadgeClick, tag?.stock]);

  const renderDate = useMemo(() => {
    const timeDiff = findTimeDiff(published_date);
    return timeDiff < 24
      ? `${timeDiff} jam yang lalu`
      : shortMonth(published_date);
  }, [published_date]);

  return (
    <Link href={link} rel="noopener noreferrer" target="_blank">
      <div
        className={`justify-between border-b border-neutral-700 items-start flex flex-row w-full pb-4 ${className}`}
      >
        <div className="flex flex-col w-3/4 justify-between h-full">
          <div>
            <MyText
              variant="heading-md"
              color="text-neutral-100"
              textClass="line-clamp-2"
              containerStyle="mb-2"
            >
              {title}
            </MyText>
            <MyText
              variant="paragraph-md"
              color="text-neutral-400"
              textClass="line-clamp-2"
            >
              {desc}
            </MyText>
          </div>
          <div className="flex-row flex items-center mt-4">
            <MyText variant="paragraph-sm">{site_name}</MyText>
            <div className="h-1 w-1 rounded-full flex mr-2 ml-2 bg-gray-400" />
            <MyText variant="paragraph-sm">{renderDate}</MyText>
          </div>
          {renderTag}
        </div>
        <div className="relative bg-neutral-700 h-24 w-24 rounded-lg overflow-hidden">
          <Image
            alt="investly-logo"
            src={image ?? ""}
            fill
            style={{ objectFit: "cover" }}
            sizes="(max-width: 94px) 100vw, (max-width: 36px) 50vw, 96px"
          />
        </div>
      </div>
    </Link>
  );
};

const formatValue = (value: number) => {
  let color: `text-${TWColor}` = "text-neutral-300";
  let formatedValue: string = "0";
  if (value > 0) {
    color = "text-success-300";
    formatedValue = `+${value}%`;
  } else if (value < 0) {
    color = "text-error-300";
    formatedValue = `${value}%`;
  } else {
    color = "text-neutral-100";
    formatedValue = `${value}%`;
  }
  return {
    color,
    formatedValue,
  };
};

export default NewsCard;
