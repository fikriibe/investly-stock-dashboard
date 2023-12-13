import React from "react";

const NewsSkeleton = () => {
  return (
    <div className="justify-between border-b border-neutral-700 items-start flex flex-row w-full pb-4 animate-pulse mb-4">
      <div className="flex flex-col w-3/4 justify-between h-full rounded-md">
        <div>
          <div className="h-4 w-full bg-neutral-500 rounded-md mb-4" />
          <div className="h-3 w-full bg-neutral-500 mb-2 rounded-md" />
          <div className="h-3 w-full bg-neutral-500 rounded-md" />
        </div>
        <div className="h-4 w-32 bg-neutral-500 mt-6 mb-4 rounded-md" />
        <div className="h-6 w-24 bg-neutral-500 rounded-md" />
      </div>
      <div className="relative bg-neutral-500 h-24 w-24 rounded-lg overflow-hidden rounded-md" />
    </div>
  );
};

export default NewsSkeleton;
