import React, { FC, useMemo } from "react"
import { MyBadge, MyText } from "@components/atoms"
import Image from "next/image"
import { shortMonth } from "@utils/dateFormat"
import { fixNumber } from "@utils/numberFormat"
import { TWColor } from "@type/general"
import Link from "next/link"

type TagProps = {
  code: string
  change_percentage: number
}

interface NewsCardProps {
  title: string
  description: string
  source: string
  link: string
  image: string
  published_date: string
  tag: {
    stock: TagProps[] | []
  }
  className?: string
}

const NewsCard: FC<NewsCardProps> = ({
  title,
  description,
  source,
  published_date,
  image,
  tag,
  className,
  link,
}) => {
  const renderTag = useMemo(() => {
    if (!!tag?.stock?.length) {
      return (
        <div className="flex flex-row items-center gap-3 mt-4">
          {tag?.stock.map(({ code, change_percentage }, idx) => (
            <MyBadge variant="secondary" color="neutral" key={idx}>
              <div className="flex flex-row items-center gap-2">
                <MyText variant="heading-xs">{code}</MyText>{" "}
                <MyText
                  variant="heading-xs"
                  color={formatValue(change_percentage).color}
                >
                  {
                    formatValue(Number(fixNumber(change_percentage, 2)))
                      .formatedValue
                  }
                </MyText>
              </div>
            </MyBadge>
          ))}
        </div>
      )
    }
    return <></>
  }, [tag?.stock])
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
              {description}
            </MyText>
          </div>
          <div className="flex-row flex items-center mt-4">
            <MyText variant="paragraph-sm">{source}</MyText>
            <div className="h-1 w-1 rounded-full flex mr-2 ml-2 bg-gray-400" />
            <MyText variant="paragraph-sm">{shortMonth(published_date)}</MyText>
          </div>
          {renderTag}
        </div>
        <div className="relative bg-neutral-700 h-24 w-24 rounded-lg p-6 overflow-hidden">
          <Image
            alt="investly-logo"
            src={image}
            objectFit="cover"
            fill={true}
          />
        </div>
      </div>
    </Link>
  )
}

const formatValue = (value: number) => {
  let color: `text-${TWColor}` = "text-neutral-300"
  let formatedValue: string = "0"
  if (value > 0) {
    color = "text-success-300"
    formatedValue = `+${value}%`
  } else {
    color = "text-error-300"
    formatedValue = `${value}%`
  }
  return {
    color,
    formatedValue,
  }
}

export default NewsCard
