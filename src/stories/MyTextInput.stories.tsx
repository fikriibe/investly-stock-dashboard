import { MyTextInput } from "@components/atoms";
import { Meta, StoryObj } from "@storybook/react";
import "../styles/globals.css";

const meta = {
  title: "Components/Atoms/MyTextInput",
  component: MyTextInput,
  parameters: {
    layout: "centered",
  },
  args: {
    label: "label",
  },
} satisfies Meta<typeof MyTextInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Large: Story = {
  args: {
    size: "large",
  },
};

export const Medium: Story = {
  args: {
    size: "medium",
  },
};

export const Small: Story = {
  args: {
    size: "small",
  },
};

export const WithIcon: Story = {
  args: {
    icon: "android",
  },
};

export const StatusColor: Story = {
  args: {
    color: "success",
  },
};

export const WithErrorText: Story = {
  args: {
    errorText: "failed",
  },
};
