import React from "react";
import { NewsCard } from "..";
import { MyText } from "@components/atoms";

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
];

const NewsList = () => {
  return (
    <div className="w-full">
      <MyText containerStyle="mb-4" size="xl" variant="heading">
        Top News
      </MyText>
      {dummyNews.map((item, idx, array) => (
        <>
          <NewsCard key={idx} {...item} />
          {idx + 1 !== array.length && (
            <div className="w-full flex h-0.5 mb-6 mt-6 bg-gray-100" />
          )}
        </>
      ))}
    </div>
  );
};

export default NewsList;
