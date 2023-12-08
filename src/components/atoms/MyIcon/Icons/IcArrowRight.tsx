import React, { SVGProps } from "react";

const IcArrowRight = (props: SVGProps<SVGSVGElement>) => {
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
      <g clipPath="url(#clip0_391_11147)">
        <path
          d="M10.5035 3.5561L11.4945 2.5648C11.9141 2.14507 12.5926 2.14507 13.0077 2.5648L21.6853 11.2409C22.1049 11.6606 22.1049 12.3394 21.6853 12.7546L13.0077 21.4352C12.5881 21.8549 11.9096 21.8549 11.4945 21.4352L10.5035 20.4439C10.0795 20.0197 10.0884 19.3276 10.5214 18.9123L15.9002 13.7861H3.07131C2.47763 13.7861 2 13.3083 2 12.7144V11.2856C2 10.6917 2.47763 10.2139 3.07131 10.2139H15.9002L10.5214 5.0877C10.0839 4.67243 10.075 3.98031 10.5035 3.5561Z"
          fill={fill}
        />
      </g>
      <defs>
        <clipPath id="clip0_391_11147">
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

IcArrowRight.defaultProps = {
  height: 24,
  width: 24,
  fill: "#68686F",
};

export default IcArrowRight;
