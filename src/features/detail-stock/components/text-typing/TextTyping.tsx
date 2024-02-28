import { MyText } from "@components/atoms";
import React, { FC, useEffect, useState } from "react";

type Props = {
  text: string;
};

const TextTyping: FC<Props> = ({ text }) => {
  const [displayText, setDisplayText] = useState("");

  useEffect(() => {
    let currentIndex = 0;

    const intervalId = setInterval(() => {
      setDisplayText((prevText) => {
        if (currentIndex === text.length) {
          clearInterval(intervalId);
          return prevText;
        }
        return prevText + text[currentIndex++];
      });
    }, 10);

    return () => clearInterval(intervalId);
  }, [text]);

  return <MyText>{displayText}</MyText>;
};

export default TextTyping;
