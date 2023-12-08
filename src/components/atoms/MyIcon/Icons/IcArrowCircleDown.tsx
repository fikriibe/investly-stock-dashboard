import React, { SVGProps } from "react";

const IcArrowCircleDown = (props: SVGProps<SVGSVGElement>) => {
  const { height, width, fill } = props;
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <g clipPath="url(#clip0_401_151)">
        <path
          d="M22 12C22 17.5242 17.5242 22 12 22C6.47581 22 2 17.5242 2 12C2 6.47581 6.47581 2 12 2C17.5242 2 22 6.47581 22 12ZM16.2097 10.8347L13.2903 13.879V6.51613C13.2903 5.97984 12.8589 5.54839 12.3226 5.54839H11.6774C11.1411 5.54839 10.7097 5.97984 10.7097 6.51613V13.879L7.79032 10.8347C7.41532 10.4435 6.79032 10.4355 6.40726 10.8185L5.96774 11.2621C5.58871 11.6411 5.58871 12.254 5.96774 12.629L11.3145 17.9798C11.6935 18.3589 12.3065 18.3589 12.6815 17.9798L18.0323 12.629C18.4113 12.25 18.4113 11.6371 18.0323 11.2621L17.5927 10.8185C17.2097 10.4355 16.5847 10.4435 16.2097 10.8347Z"
          fill={fill}
        />
      </g>
      <defs>
        <clipPath id="clip0_401_151">
          <rect
            width="20"
            height="20"
            fill="white"
            transform="translate(2 2)"
          />
        </clipPath>
      </defs>
    </svg>
  );
};

IcArrowCircleDown.defaultProps = {
  height: 24,
  width: 24,
  fill: "#68686F",
};

export default IcArrowCircleDown;
