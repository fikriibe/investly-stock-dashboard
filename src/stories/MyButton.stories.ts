import { MyButton } from "@components/atoms";
import type { Meta, StoryObj } from "@storybook/react";

const meta = {
  title: "Components/Atoms/MyButton",
  component: MyButton,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {},
} satisfies Meta<typeof MyButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    label: "button",
  },
};
