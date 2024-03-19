import { MyToggle } from "@components/atoms";
import { Meta, StoryObj } from "@storybook/react";
import "../styles/globals.css";

const meta = {
  title: "Components/Atoms/MyToggle",
  component: MyToggle,
  parameters: {
    layout: "centered",
  },
  args: {},
} satisfies Meta<typeof MyToggle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Checked: Story = {
  args: {
    checked: true,
  },
};
export const UnChecked: Story = {
  args: {
    checked: false,
  },
};
