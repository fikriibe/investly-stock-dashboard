import { MyChart } from "../components/molecules/chart";
import type { Meta, StoryObj } from "@storybook/react";
import { withTests } from "@storybook/addon-jest";
import results from "../../.jest-test-results.json";

const meta = {
  title: "Components/Molecules/MyChart",
  component: MyChart,
  parameters: {
    layout: "centered",
  },
  decorators: [withTests({ results })],
} satisfies Meta<typeof MyChart>;

export default meta;
type Story = StoryObj<typeof meta>;

const categories = ["Africa", "America", "Asia", "Europe"];

const series = [
  {
    name: "Year 1990",
    data: [631, 727, 3202, 721],
  },
  {
    name: "Year 2000",
    data: [814, 841, 3714, 726],
  },
  {
    name: "Year 2018",
    data: [1276, 1007, 4561, 746],
  },
  {
    name: "Year 2020",
    data: [1276, 841, 3202, 746],
  },
];

export const Bar: Story = {
  args: {
    id: "chart-bar",
    options: {
      chart: {
        type: "bar",
      },
      xAxis: { categories },
      series: series.map((item) => ({ type: "bar", ...item })),
    },
  },
};

export const Line: Story = {
  args: {
    id: "chart-line",
    options: {
      chart: {
        type: "line",
      },
      xAxis: { categories },
      series: series.map((item) => ({ type: "line", ...item })),
    },
  },
};

export const Area: Story = {
  args: {
    id: "chart-area",
    options: {
      chart: {
        type: "area",
      },
      xAxis: { categories },
      series: series.map((item) => ({ type: "area", ...item })),
    },
  },
};

export const CandleStick: Story = {
  args: {
    id: "chart-candletick",
    options: {
      chart: {
        type: "candlestick",
      },
      xAxis: {
        categories: [
          "2023-01-01",
          "2023-02-01",
          "2023-03-01",
          "2023-04-01",
          "2023-05-01",
        ],
      },
      series: [
        {
          type: "candlestick",
          name: "",
          data: [
            [150, 160, 140, 155],
            [155, 165, 145, 160],
            [160, 170, 155, 165],
            [165, 175, 160, 170],
            [170, 180, 165, 175],
          ],
        },
      ],
    },
  },
};

export const Pie: Story = {
  args: {
    id: "chart-pie",
    options: {
      chart: {
        type: "pie",
      },
      title: {
        text: "Time Allocation in a Day",
      },
      series: [
        {
          type: "pie",
          name: "",
          data: [
            { name: "Work", y: 40 },
            { name: "Sleep", y: 30 },
            { name: "Leisure", y: 20 },
            { name: "Meals", y: 5 },
            { name: "Commute", y: 5 },
          ],
        },
      ],
    },
  },
};
