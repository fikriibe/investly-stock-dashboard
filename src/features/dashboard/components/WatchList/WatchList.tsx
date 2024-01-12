import React, { FC, useCallback, useMemo, useRef, useState } from "react";
import { IndexCard } from "../IndexCard";
import { MyButton, MyIcon, MyText } from "@components/atoms";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { WatchlistServiceType } from "@infra/services/watchlist/type";
import WatchlistSekeleton from "./components/WatchlistSekeleton";
import { MyEmptyList } from "@components/molecules";
import { PopupIndex } from "../PopupIndex";

interface WatchListProp {
  data?: WatchlistServiceType.WatchList.Response["data"];
  isLoading?: boolean;
  onRefresh?: () => void;
  // onEditClicked: () => void;
  onItemDelete?: (code: string, type?: "add" | "remove") => void;
  // TODO: CHANGE TYPE WHEN API READY
}

const WatchList: FC<WatchListProp> = ({
  data,
  isLoading,
  onRefresh,
  onItemDelete,
  // onEditClicked,
}) => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const [showPopup, setShowPopup] = useState<boolean>(false);
  const onClickEdit = useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setShowPopup((prev) => !prev);
  }, []);

  const buttonStyle =
    "absolute group-hover:opacity-100 opacity-0 rounded-full transform ease-in-out duration-300 bg-neutral-300 bg-opacity-20 z-10 top-10";

  const content = useMemo(() => {
    if (isLoading) {
      return (
        <div className="flex mt-4">
          {Array.from(Array.from({ length: 5 }, (_, index) => index)).map(
            (_item, idx) => (
              <WatchlistSekeleton key={idx} />
            )
          )}
          ;
        </div>
      );
    }
    if (!isLoading && !data?.length) {
      return (
        <div className="w-full mt-4 items-center justify-center flex border border-neutral-700 rounded-lg h-[130px]">
          <MyEmptyList
            onRefresh={onRefresh}
            description="Unable to load index data. Please try again later."
          />
        </div>
      );
    }
    const injectSwiperStyle = { paddingTop: "16px" };
    return (
      <div className="relative group">
        <MyButton ref={nextRef} isIcon className={`${buttonStyle} right-0`}>
          <MyIcon name="chevron-right" size={20} fill="neutral-100" />
        </MyButton>
        <MyButton ref={prevRef} isIcon className={`${buttonStyle} -left-6`}>
          <MyIcon name="chevron-left" size={20} fill="neutral-100" />
        </MyButton>
        <Swiper
          modules={[Navigation]}
          slidesPerView={5}
          spaceBetween={4}
          style={injectSwiperStyle}
          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current,
          }}
          onBeforeInit={(swiper) => {
            if (swiper.params.navigation) {
              //@ts-ignore
              swiper.params.navigation.prevEl = prevRef.current;
              //@ts-ignore
              swiper.params.navigation.nextEl = nextRef.current;
            }
          }}
        >
          {data?.map(({ ...props }, idx) => (
            <SwiperSlide key={idx}>
              <IndexCard onDelete={onItemDelete} {...props} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    );
  }, [data, isLoading, onItemDelete, onRefresh]);

  return (
    <div className="w-full max-w-1232 mx-auto relative">
      {showPopup && (
        <PopupIndex
          onCancel={() => setShowPopup(false)}
          className="absolute z-10 right-0"
        />
      )}
      <div className="flex flex-row justify-between items-center">
        <MyText variant="heading-lg">Index</MyText>
        <MyButton
          variant="link"
          color="primary"
          size="small"
          onClick={onClickEdit}
        >
          Edit
        </MyButton>
      </div>
      <>{content}</>
    </div>
  );
};

export default WatchList;
