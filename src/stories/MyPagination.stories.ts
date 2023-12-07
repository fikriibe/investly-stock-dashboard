import { MyPagination } from "@components/molecules"
import type { Meta, StoryObj } from "@storybook/react"

const meta = {
  title: "Components/Molecules/MyPagination",
  component: MyPagination,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {},
} satisfies Meta<typeof MyPagination>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {
    totalPages: 15,
    currentPage: 1,
  },
}
