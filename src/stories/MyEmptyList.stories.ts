import { MyEmptyList } from "@components/molecules";
import type { Meta, StoryObj } from "@storybook/react";

const meta = {
  title: "Components/Molecules/MyEmptyList",
  component: MyEmptyList,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {},
} satisfies Meta<typeof MyEmptyList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {},
};
