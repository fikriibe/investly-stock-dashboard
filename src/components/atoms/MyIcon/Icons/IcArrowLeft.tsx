import React, { SVGProps } from "react";

const IcArrowLeft = (props: SVGProps<SVGSVGElement>) => {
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
      <g clipPath="url(#clip0_392_86)">
        <path
          d="M13.4965 20.4439L12.5055 21.4352C12.0859 21.8549 11.4074 21.8549 10.9923 21.4352L2.3147 12.7591C1.8951 12.3394 1.8951 11.6606 2.3147 11.2454L10.9923 2.5648C11.4119 2.14507 12.0904 2.14507 12.5055 2.5648L13.4965 3.5561C13.9205 3.98031 13.9116 4.67243 13.4786 5.0877L8.09977 10.2139H20.9287C21.5224 10.2139 22 10.6917 22 11.2856V12.7144C22 13.3083 21.5224 13.7861 20.9287 13.7861H8.09977L13.4786 18.9123C13.9161 19.3276 13.925 20.0197 13.4965 20.4439Z"
          fill={fill}
        />
      </g>
      <defs>
        <clipPath id="clip0_392_86">
          <rect
            width="20"
            height="19.5"
            fill="white"
            transform="translate(2 2.25)"
          />
        </clipPath>
      </defs>
    </svg>
  );
};

IcArrowLeft.defaultProps = {
  height: 24,
  width: 24,
  fill: "#68686F",
};

export default IcArrowLeft;
