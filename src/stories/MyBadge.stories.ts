import { MyBadge } from "@components/atoms"
import type { Meta, StoryObj } from "@storybook/react"

const meta = {
  title: "Components/Atoms/MyBadge",
  component: MyBadge,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {},
} satisfies Meta<typeof MyBadge>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {
    variant: "primary",
    color: "highlight",
    children: "Label",
  },
}
