import { MyFooter } from "@components/organisms";
import type { Meta, StoryObj } from "@storybook/react";

const meta = {
  title: "Components/Organisms/MyFooter",
  component: MyFooter,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {},
} satisfies Meta<typeof MyFooter>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {},
};
