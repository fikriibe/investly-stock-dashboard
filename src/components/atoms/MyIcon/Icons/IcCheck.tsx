import React, { SVGProps } from "react";

const IcCheck = (props: SVGProps<SVGSVGElement>) => {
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
      <g clipPath="url(#clip0_419_2123)">
        <path
          d="M8.79289 19.167L2.29288 12.6645C1.90237 12.2738 1.90237 11.6404 2.29288 11.2497L3.70706 9.83497C4.09757 9.44427 4.73077 9.44427 5.12128 9.83497L9.5 14.2153L18.8787 4.83303C19.2692 4.44237 19.9024 4.44237 20.2929 4.83303L21.7071 6.2478C22.0976 6.63846 22.0976 7.27187 21.7071 7.66256L10.2071 19.167C9.81656 19.5577 9.1834 19.5577 8.79289 19.167Z"
          fill={fill}
        />
      </g>
      <defs>
        <clipPath id="clip0_419_2123">
          <rect
            width="20"
            height="14.92"
            fill="white"
            transform="translate(2 4.54004)"
          />
        </clipPath>
      </defs>
    </svg>
  );
};

IcCheck.defaultProps = {
  height: 24,
  width: 24,
  fill: "#68686F",
};

export default IcCheck;
