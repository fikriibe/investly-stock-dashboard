import { MyIcon } from "@components/atoms";
import type { Meta, StoryObj } from "@storybook/react";

const meta = {
  title: "Components/Atoms/MyButton",
  component: MyIcon,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {},
} satisfies Meta<typeof MyIcon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const IconXl: Story = {
  args: {
    name: "user",
    size: 24,
  },
};
export const IconLg: Story = {
  args: {
    name: "user",
    size: 20,
  },
};
export const IconMd: Story = {
  args: {
    name: "user",
    size: 18,
  },
};
export const IconSm: Story = {
  args: {
    name: "user",
    size: 16,
  },
};
