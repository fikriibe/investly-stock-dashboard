import React, { SVGProps } from "react";

const IcStar = (props: SVGProps<SVGSVGElement>) => {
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
      <g clipPath="url(#clip0_441_10523)">
        <path
          d="M10.9271 3.09574L8.48599 8.04461L3.02432 8.84077C2.04488 8.9828 1.65235 10.1901 2.36263 10.8816L6.31403 14.7316L5.37945 20.1701C5.21123 21.1531 6.24674 21.8895 7.11403 21.4297L12 18.8619L16.886 21.4297C17.7533 21.8858 18.7888 21.1531 18.6206 20.1701L17.686 14.7316L21.6374 10.8816C22.3476 10.1901 21.9551 8.9828 20.9757 8.84077L15.514 8.04461L13.0729 3.09574C12.6355 2.21361 11.3682 2.2024 10.9271 3.09574Z"
          fill={fill}
        />
      </g>
      <defs>
        <clipPath id="clip0_441_10523">
          <rect
            width="20"
            height="19.14"
            fill="white"
            transform="translate(2 2.42993)"
          />
        </clipPath>
      </defs>
    </svg>
  );
};

IcStar.defaultProps = {
  height: 24,
  width: 24,
  fill: "#68686F",
};

export default IcStar;
