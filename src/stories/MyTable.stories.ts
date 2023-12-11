import { MyTable } from "@components/molecules/table";
import { Meta, StoryObj } from "@storybook/react";
import { action } from "@storybook/addon-actions";
import "../styles/globals.css";

const meta = {
  title: "Components/Molecules/MyTable",
  component: MyTable,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {},
} satisfies Meta<typeof MyTable>;

export default meta;
type Story = StoryObj<typeof meta>;

const EXAMPLE_DATA = [
  { id: "1", name: "John", age: 20 },
  { id: "2", name: "Deep", age: 50 },
  { id: "3", name: "Amber", age: 30 },
];

export const Default: Story = {
  args: {
    data: EXAMPLE_DATA,
    columns: [
      { label: "Id", renderCell: ({ id }) => id },
      { label: "Name", renderCell: ({ name }) => String(name) },
    ],
  },
};

export const Sort: Story = {
  args: {
    data: EXAMPLE_DATA,
    columns: [
      { label: "Name", renderCell: ({ name }) => String(name) },
      {
        label: "Age",
        renderCell: ({ age }) => String(age),
        onSort: (arr) => arr.sort((a, b) => Number(a.age) - Number(b.age)),
      },
    ],
    sorting(data, onSort) {
      action("onSort")(data, onSort);
    },
  },
};
