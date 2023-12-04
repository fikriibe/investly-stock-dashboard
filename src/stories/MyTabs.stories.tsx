import { MyTabs } from "@components/molecules"
import type { Meta, StoryObj } from "@storybook/react"

const dataTabs = [
  {
    title: "Overview",
    children: <span>TES</span>,
  },
  {
    title: "Performance",
    children: <span>TES 2</span>,
  },
]

const meta = {
  title: "Components/Molecules/MyTabs",
  component: MyTabs,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {},
} satisfies Meta<typeof MyTabs>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {
    data: dataTabs,
  },
}
