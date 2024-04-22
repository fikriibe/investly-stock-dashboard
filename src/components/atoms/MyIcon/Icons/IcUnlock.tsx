import React, { SVGProps } from "react";

const IcUnlock = (props: SVGProps<SVGSVGElement>) => {
  const { height, width, fill } = props;
  return (
    <svg {...props} width={width} height={height} viewBox="0 0 24 24" fill="none" >
      <path
        d="M14.2222 8.11011C14.2222 6.57539 15.4653 5.33233 17 5.33233C18.5347 5.33233 19.7778 6.57539 19.7778 8.11011V9.77677C19.7778 10.3914 20.2743 10.8879 20.8889 10.8879C21.5035 10.8879 22 10.3914 22 9.77677V8.11011C22 5.34969 19.7604 3.11011 17 3.11011C14.2396 3.11011 12 5.34969 12 8.11011V9.77677H4.22222C2.99653 9.77677 2 10.7733 2 11.999V18.6657C2 19.8914 2.99653 20.8879 4.22222 20.8879H15.3333C16.559 20.8879 17.5556 19.8914 17.5556 18.6657V11.999C17.5556 10.7733 16.559 9.77677 15.3333 9.77677H14.2222V8.11011Z"
        fill={fill}
      />
    </svg>
  );
};

IcUnlock.defaultProps = {
  height: 24,
  width: 24,
  fill: "#68686F",
};

export default IcUnlock;
