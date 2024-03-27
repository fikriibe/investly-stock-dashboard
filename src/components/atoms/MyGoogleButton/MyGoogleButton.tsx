import React, { FC } from "react";
import { MyButton, MyIcon } from "..";

interface Props {
  isLogin?: boolean;
  onClick?: () => void;
}

const MyGoogleButton: FC<Props> = ({ isLogin, onClick }) => {
  return (
    <MyButton isFull variant="secondary" onClick={onClick}>
      <div className="flex items-center gap-2">
        <MyIcon name="google" size={16} />
        <span>{`${isLogin ? "Login" : "Register"} with Google`}</span>
      </div>
    </MyButton>
  );
};

export default MyGoogleButton;
