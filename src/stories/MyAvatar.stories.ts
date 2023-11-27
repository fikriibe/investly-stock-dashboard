import { MyAvatar } from "@components/atoms";
import type { Meta, StoryObj } from "@storybook/react";

const meta = {
  title: "Components/Atoms/MyAvatar",
  component: MyAvatar,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {},
} satisfies Meta<typeof MyAvatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Theme: Story = {
  args: {
    type: "theme",
    size: "lg",
  },
};
export const Icon: Story = {
  args: {
    type: "icon",
    size: "lg",
  },
};
export const Photo: Story = {
  args: {
    type: "photo",
    size: "lg",
    source: "/logo-white.webp",
  },
};
