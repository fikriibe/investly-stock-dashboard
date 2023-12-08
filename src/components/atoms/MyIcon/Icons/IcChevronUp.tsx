import React, { SVGProps } from "react";

const IcChevronUp = (props: SVGProps<SVGSVGElement>) => {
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
      <g clipPath="url(#clip0_418_1647)">
        <path
          d="M12.7772 6.25204L21.678 15.1548C22.1073 15.5842 22.1073 16.2803 21.678 16.7096L20.6399 17.748C20.2114 18.1766 19.5168 18.1775 19.0873 17.7498L12 10.6942L4.91274 17.7499C4.48319 18.1775 3.78864 18.1767 3.36009 17.748L2.32196 16.7097C1.89268 16.2803 1.89268 15.5842 2.32196 15.1549L11.2228 6.25209C11.652 5.82272 12.348 5.82272 12.7772 6.25204Z"
          fill={fill}
        />
      </g>
      <defs>
        <clipPath id="clip0_418_1647">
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

IcChevronUp.defaultProps = {
  height: 24,
  width: 24,
  fill: "#68686F",
};

export default IcChevronUp;
