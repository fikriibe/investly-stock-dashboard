import React from "react";
import useToggle from "../hooks/useToggle";
import type { Meta, StoryObj } from "@storybook/react";
import { action } from "@storybook/addon-actions";

const Demo = ({ initialValue = false }: { initialValue?: boolean }) => {
  const [state, toggle] = useToggle(initialValue);
  return (
    <button
      onClick={() => {
        action("toggle")(String(!state));
        toggle();
      }}
    >
      {String(state)}
    </button>
  );
};

const meta = {
  title: "Hooks/useToggle",
  component: ({ initialValue }) => (
    <Demo initialValue={initialValue} key={String(initialValue)} />
  ),
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof Demo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    initialValue: true,
  },
};
