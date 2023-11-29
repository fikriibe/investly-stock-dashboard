import React, { FC } from "react";
import { MyText } from "@components/atoms";
import Image from "next/image";

interface NewsCardProps {
  title: string;
  description: string;
  source: string;
  time: string;
}

const NewsCard: FC<NewsCardProps> = ({ title, description, source, time }) => {
  return (
    <div className="justify-between items-start flex flex-row w-full">
      <div className="flex flex-col w-3/4 justify-between h-full">
        <div>
          <MyText variant="heading-lg" color="text-neutral-100">
            {title}
          </MyText>
          <MyText variant="paragraph-md" color="text-neutral-400">
            {description}
          </MyText>
        </div>
        <div className="flex-row flex items-center mt-4">
          <MyText variant="paragraph-sm">{source}</MyText>
          <div className="h-2 w-2 rounded-full flex mr-2 ml-2 bg-gray-400" />
          <MyText variant="paragraph-sm">{time}</MyText>
        </div>
      </div>
      <Image
        alt="investly-logo"
        src={"/vercel.svg"}
        height={200}
        width={200}
        objectFit="cover"
        className="bg-gray-100 h-40 w-40 rounded-lg p-6"
      />
    </div>
  );
};

export default NewsCard;
