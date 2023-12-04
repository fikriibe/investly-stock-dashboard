import { MyDivider } from "@components/atoms"
import type { Meta, StoryObj } from "@storybook/react"

const meta = {
  title: "Components/Atoms/MyDivider",
  component: MyDivider,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {},
} satisfies Meta<typeof MyDivider>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {
    direction: "horizontal",
    variant: "line",
  },
}
