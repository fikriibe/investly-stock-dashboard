import React, { SVGProps } from "react";

const IcArrowCircleUp = (props: SVGProps<SVGSVGElement>) => {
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
      <g clipPath="url(#clip0_400_88)">
        <path
          d="M2 12C2 6.47581 6.47581 2 12 2C17.5242 2 22 6.47581 22 12C22 17.5242 17.5242 22 12 22C6.47581 22 2 17.5242 2 12ZM7.79032 13.1653L10.7097 10.121V17.4839C10.7097 18.0202 11.1411 18.4516 11.6774 18.4516H12.3226C12.8589 18.4516 13.2903 18.0202 13.2903 17.4839V10.121L16.2097 13.1653C16.5847 13.5565 17.2097 13.5645 17.5927 13.1815L18.0323 12.7379C18.4113 12.3589 18.4113 11.746 18.0323 11.371L12.6855 6.02016C12.3065 5.64113 11.6935 5.64113 11.3185 6.02016L5.96371 11.371C5.58468 11.75 5.58468 12.3629 5.96371 12.7379L6.40323 13.1815C6.79032 13.5645 7.41532 13.5565 7.79032 13.1653Z"
          fill={fill}
        />
      </g>
      <defs>
        <clipPath id="clip0_400_88">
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

IcArrowCircleUp.defaultProps = {
  height: 24,
  width: 24,
  fill: "#68686F",
};

export default IcArrowCircleUp;
