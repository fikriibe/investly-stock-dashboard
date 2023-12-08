import React, { SVGProps } from "react";

const IcChevronLeft = (props: SVGProps<SVGSVGElement>) => {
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
      <g clipPath="url(#clip0_418_1826)">
        <path
          d="M6.25185 11.2226L15.1547 2.32186C15.584 1.89271 16.2802 1.89271 16.7095 2.32186L17.748 3.36013C18.1767 3.78882 18.1772 4.48314 17.7498 4.91274L10.6939 11.9998L17.7493 19.0873C18.1772 19.5169 18.1763 20.2112 17.7475 20.6399L16.709 21.6781C16.2798 22.1073 15.5835 22.1073 15.1543 21.6781L6.25185 12.777C5.82263 12.3478 5.82263 11.6517 6.25185 11.2226Z"
          fill={fill}
        />
      </g>
      <defs>
        <clipPath id="clip0_418_1826">
          <rect
            width="12.14"
            height="20"
            fill="white"
            transform="translate(5.92993 2)"
          />
        </clipPath>
      </defs>
    </svg>
  );
};

IcChevronLeft.defaultProps = {
  height: 24,
  width: 24,
  fill: "#68686F",
};

export default IcChevronLeft;
