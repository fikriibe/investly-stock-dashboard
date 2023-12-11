import { MyTextInputPassword } from "@components/molecules";
import type { Meta, StoryObj } from "@storybook/react";

const meta = {
  title: "Components/Molecules/MyTextInputPassword",
  component: MyTextInputPassword,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {},
} satisfies Meta<typeof MyTextInputPassword>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    initialShowPass: false,
  },
};
