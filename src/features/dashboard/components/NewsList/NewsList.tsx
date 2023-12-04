import React, { FC } from "react"
import { NewsCard } from ".."
import { MyDivider, MyText } from "@components/atoms"

interface NewsListProps {
  className?: string
}

const dummyNews = [
  {
    title: "Sample Title 1",
    description:
      "It is a long established fact that a reader will be distracted by the readable. It is a long established fact that a reader will be distracted by the readable. It is a long established fact that a reader will be distracted by the readable .It is a long established fact that a reader will be distracted by the readable .It is a long established fact that a reader will be distracted by the readable  ",
    time: "2023-11-21T12:00:00",
    source: "CNBC",
  },
  {
    title: "Sample Title 2",
    description:
      "It is a long established fact that a reader will be distracted by the readable. It is a long established fact that a reader will be distracted by the readable. It is a long established fact that a reader will be distracted by the readable .It is a long established fact that a reader will be distracted by the readable .It is a long established fact that a reader will be distracted by the readable  ",
    time: "2023-11-22T15:30:00",
    source: "Kompas",
  },
  // Add more objects as needed
]

const NewsList: FC<NewsListProps> = ({ className }) => {
  return (
    <div className={`w-full ${className}`}>
      <MyText containerStyle="mb-4" variant="heading-xl">
        Top News
      </MyText>
      {dummyNews.map((item, idx, array) => (
        <>
          <NewsCard key={idx} {...item} />
          {idx + 1 !== array.length && <MyDivider className="my-6" />}
        </>
      ))}
    </div>
  )
}

export default NewsList
