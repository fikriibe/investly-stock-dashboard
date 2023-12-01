import { MyFilter } from "@components/atoms"
import type { Meta, StoryObj } from "@storybook/react"

const meta = {
  title: "Components/Atoms/MyFilter",
  component: MyFilter,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {},
} satisfies Meta<typeof MyFilter>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {
    children: "Label",
    active: true,
  },
}
