import React, { FC } from "react";
import { MyButton, MyIcon } from "..";

interface Props extends React.HTMLProps<HTMLButtonElement> {
  isLogin?: boolean;
}

const MyGoogleButton: FC<Props> = ({ isLogin }) => {
  //TODO: INSTALl OAUTH REACT GOOGLE PACKAGE AND IMPLEMENT ON THIS COMPONENT
  return (
    <MyButton isFull variant="secondary">
      <div className="flex items-center gap-2">
        <MyIcon name="google" size={16} />
        <span>{`${isLogin ? "Login" : "Register"} with Google`}</span>
      </div>
    </MyButton>
  );
};

export default MyGoogleButton;
