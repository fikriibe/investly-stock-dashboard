import { MyHeader } from "@components/organisms";
import type { Meta, StoryObj } from "@storybook/react";

const meta = {
  title: "Components/Organisms/MyHeader",
  component: MyHeader,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {},
} satisfies Meta<typeof MyHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {},
};
