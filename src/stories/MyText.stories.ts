import { MyText } from "@components/atoms";
import type { Meta, StoryObj } from "@storybook/react";

const meta = {
  title: "Components/Atoms/MyText",
  component: MyText,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {},
} satisfies Meta<typeof MyText>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    children: "Test Text",
    size: "lg",
    variant: "heading",
  },
};
