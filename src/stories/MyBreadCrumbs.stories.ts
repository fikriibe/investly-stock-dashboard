import { MyBreadCrumbs } from "@components/molecules";
import type { Meta, StoryObj } from "@storybook/react";

const meta = {
  title: "Components/Molecules/MyBreadCrumbs",
  component: MyBreadCrumbs,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {},
} satisfies Meta<typeof MyBreadCrumbs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    breadcrumbs: [
      {
        title: "News",
        path: "#",
      },
    ],
  },
};
