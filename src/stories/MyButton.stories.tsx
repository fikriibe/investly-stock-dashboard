import { MyButton, MyIcon } from "@components/atoms";
import type { Meta, StoryObj } from "@storybook/react";
import "../styles/globals.css";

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
    variant: "primary",
    children: "Button",
  },
};

export const Secondary: Story = {
  args: {
    variant: "secondary",
    children: "Button",
  },
};

export const Teriary: Story = {
  args: {
    variant: "teriary",
    children: "Button",
  },
};

export const Link: Story = {
  args: {
    variant: "link",
    children: "Button",
  },
};

export const IconButton: Story = {
  args: {
    isIcon: true,
    children: <MyIcon name="android" />,
  },
};
