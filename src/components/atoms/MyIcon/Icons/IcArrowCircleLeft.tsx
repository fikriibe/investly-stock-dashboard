import React, { SVGProps } from "react";

const IcArrowCircleLeft = (props: SVGProps<SVGSVGElement>) => {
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
      <g clipPath="url(#clip0_402_208)">
        <path
          d="M12 22C6.47581 22 2 17.5242 2 12C2 6.47581 6.47581 2 12 2C17.5242 2 22 6.47581 22 12C22 17.5242 17.5242 22 12 22ZM13.1653 16.2097L10.121 13.2903H17.4839C18.0202 13.2903 18.4516 12.8589 18.4516 12.3226V11.6774C18.4516 11.1411 18.0202 10.7097 17.4839 10.7097H10.121L13.1653 7.79032C13.5565 7.41532 13.5645 6.79032 13.1815 6.40726L12.7379 5.96774C12.3589 5.58871 11.746 5.58871 11.371 5.96774L6.02016 11.3145C5.64113 11.6935 5.64113 12.3065 6.02016 12.6815L11.371 18.0323C11.75 18.4113 12.3629 18.4113 12.7379 18.0323L13.1815 17.5927C13.5645 17.2097 13.5565 16.5847 13.1653 16.2097Z"
          fill={fill}
        />
      </g>
      <defs>
        <clipPath id="clip0_402_208">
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

IcArrowCircleLeft.defaultProps = {
  height: 24,
  width: 24,
  fill: "#68686F",
};

export default IcArrowCircleLeft;
