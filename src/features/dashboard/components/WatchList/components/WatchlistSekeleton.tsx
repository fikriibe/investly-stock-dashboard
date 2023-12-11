import React from "react";

const WatchlistSekeleton = () => {
  return (
    <div className="w-[226px] h-[88px] rounded-lg border border-neutral-600 animate-pulse flex flex-row gap-4 p-3 mr-4">
      <div className="flex flex-col justify-between">
        <div className="w-[34px] h-4 bg-neutral-500 rounded-md" />
        <div className="w-[69px] h-5 bg-neutral-500 rounded-md" />
        <div className="w-[90px] h-4 bg-neutral-500 rounded-md" />
      </div>
      <div className="w-[96px] h-16 bg-neutral-500 rounded-md" />
    </div>
  );
};

export default WatchlistSekeleton;
