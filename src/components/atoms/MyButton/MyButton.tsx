import React, { FC } from "react";

interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
}

const MyButton: FC<Props> = ({ label, onClick }) => {
  return (
    <button onClick={onClick} data-testid="button">
      {label}
    </button>
  );
};

export default MyButton;
