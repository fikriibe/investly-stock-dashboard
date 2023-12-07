import React, { FC, useMemo } from "react"
import { MyIcon, MyText } from "@components/atoms"
import { MyChart } from "@components/molecules/chart"
import { config } from "./config"
import { SeriesOptionsType } from "highcharts"

interface IndexCardProp {
  containerStyle?: string
  data?: any[]
  // TODO: ADJUST TYPE WHEN API READY
}

const IndexCard: FC<IndexCardProp> = ({ containerStyle, data }) => {
  const options = useMemo(() => {
    return {
      ...config,
      series: [
        {
          type: "area",
          name: "USD to EUR",
          data: data,
          color: "#8DE4C7",
        },
      ] as SeriesOptionsType[],
    }
  }, [data])
  return (
    <div
      className={`w-[226px] transition-transform hover:-translate-y-1.5 hover:shadow-2xl hover:drop-shadow-2xl duration-300 ease-in-out relative flex flex-row border dark:border-neutral-600 bg-neutral-700 rounded-lg p-3 ${containerStyle}`}
    >
      {/* TODO: ADD DELETE FUNCTION ON THIS FUNCTION  */}
      <button className="absolute top-2 right-2 rounded-full hover:bg-surface p-1">
        <MyIcon name="times" size={12} fill="neutral-400" />
      </button>
      <div>
        <MyText variant="paragraph-md">IHSG</MyText>
        <MyText variant="heading-md">6,991</MyText>
        <MyText
          variant="paragraph-md"
          color="text-success-300"
        >{`+4.41(0.12)`}</MyText>
      </div>
      <MyChart
        id="chart-index-card"
        className="h-16 w-24 flex ml-4"
        options={options}
      />
    </div>
  )
}

export default IndexCard
