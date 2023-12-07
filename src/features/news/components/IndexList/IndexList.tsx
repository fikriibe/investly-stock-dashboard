import React, { FC, useMemo, useRef, useState } from "react";
import { IndexCard } from "../IndexCard";
import { MyButton, MyIcon, MyText } from "@components/atoms";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { IndexEditCard } from "../IndexEditCard";

interface IndexListProp {
  data: any[];
  handleClickEdit: () => void;
  // TODo: CHANGE TYPE WHEN API READY
}

const IndexList: FC<IndexListProp> = ({ data, handleClickEdit }) => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  // TODO: CHANGE INTO REAL DATA (INTEGRATION)
  const dummy = useMemo(() => {
    return [
      { id: 1, data },
      { id: 2, data },
      { id: 3, data },
      { id: 4, data },
      { id: 5, data },
      { id: 6, data },
    ];
  }, [data]);

  const injectSwiperStyle = { paddingTop: "16px" };
  const buttonStyle =
    "absolute group-hover:opacity-100 opacity-0 rounded-full transform ease-in-out duration-300 bg-neutral-300 bg-opacity-20 z-10 top-10";

  return (
    <div className="w-full max-w-[1232px] mx-auto relative">
      <div className="flex flex-row justify-between items-center">
        <MyText variant="heading-lg">Index</MyText>
        <MyButton
          variant="link"
          color="primary"
          size="small"
          onClick={handleClickEdit}
        >
          Edit
        </MyButton>
      </div>
      <div className="relative group ">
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
          {dummy.map((item, idx) => (
            <SwiperSlide key={idx}>
              <IndexCard data={item.data} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default IndexList;
