import { MyText } from "@components/atoms";
import { MyChart } from "@components/molecules";
import { chartColor, getTwColor } from "@utils/color";
import React from "react";

const SummarySector = () => {
  // Example categories
  const categories = [
    "Pertambangan",
    "Perdagangan",
    "Aneka Industri",
    "Keuangan",
    "Industri dasar kimia",
    "Industri barang konsumsi",
    "Kesehatan",
    "Transport dan logistik",
    "Teknologi",
    "Energi",
    "Manusia",
  ];

  const dataValues = [5, 3, 4, 7, 2, 6, 6, 1, 4, 2, 5];
  return (
    <div className="border border-neutral-600 rounded-[12px] items-center justify-center">
      <MyText variant="heading-sm" containerStyle="w-full text-center mt-4">
        By Sector Quantity
      </MyText>
      <MyChart
        id="aum-by-sector-quantity"
        options={{
          chart: {
            type: "column",
            backgroundColor: "transparent",
            height: 300,
            marginRight: 64,
            marginLeft: 40,
            marginTop: 40,
          },
          xAxis: {
            categories,
            labels: {
              enabled: false,
              style: {
                color: "white",
              },
            },
            crosshair: true,
          },
          yAxis: {
            title: {
              text: "",
            },
            opposite: true,
            enabled: true,
            gridLineColor: "#383842",
            labels: {
              align: "right",
              x: 36,
              style: {
                fontSize: "12px",
                fontFamily: "Arial, sans-serif",
                fontWeight: "bold",
                color: getTwColor("neutral-500"),
              },
            },
          },

          legend: {
            enabled: true,
            align: "center",
            verticalAlign: "bottom",
            layout: "horizontal",
            itemStyle: {
              fontWeight: "normal",
              fontSize: "12px",
              color: "white",
            },
          },
          credits: {
            enabled: false,
          },
          plotOptions: {
            column: {
              borderRadius: "25%",
              borderWidth: 0,
              groupPadding: 0.01,
              pointWidth: 20,
            },
          },
          colors: chartColor,
          series: categories.map((category, index) => ({
            name: category,
            type: "column",
            data: [dataValues[index]],
          })),
        }}
      />
    </div>
  );
};

export default SummarySector;
