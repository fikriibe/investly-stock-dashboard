import React, { SVGProps } from "react";

const IcChevronDown = (props: SVGProps<SVGSVGElement>) => {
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
      <g clipPath="url(#clip0_418_1776)">
        <path
          d="M11.2228 17.7481L2.32196 8.84526C1.89268 8.41588 1.89268 7.71976 2.32196 7.29044L3.36009 6.25207C3.78864 5.82343 4.48319 5.82261 4.91274 6.25024L12 13.3059L19.0873 6.25024C19.5168 5.82261 20.2114 5.82343 20.6399 6.25207L21.678 7.29044C22.1073 7.71981 22.1073 8.41593 21.678 8.84526L12.7773 17.7481C12.348 18.1774 11.652 18.1774 11.2228 17.7481Z"
          fill={fill}
        />
      </g>
      <defs>
        <clipPath id="clip0_418_1776">
          <rect
            width="20"
            height="12.14"
            fill="white"
            transform="translate(2 5.93005)"
          />
        </clipPath>
      </defs>
    </svg>
  );
};

IcChevronDown.defaultProps = {
  height: 24,
  width: 24,
  fill: "#68686F",
};

export default IcChevronDown;
