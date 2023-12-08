import React, { SVGProps } from "react";

const IcSearch = (props: SVGProps<SVGSVGElement>) => {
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
      <g clipPath="url(#clip0_440_10200)">
        <path
          d="M21.7263 19.2933L17.8318 15.3987C17.656 15.2229 17.4177 15.1253 17.1677 15.1253H16.531C17.6091 13.7463 18.2498 12.0119 18.2498 10.1252C18.2498 5.63679 14.6131 2 10.1249 2C5.63667 2 2 5.63679 2 10.1252C2 14.6135 5.63667 18.2503 10.1249 18.2503C12.0116 18.2503 13.7459 17.6097 15.1248 16.5315V17.1683C15.1248 17.4183 15.2225 17.6566 15.3982 17.8323L19.2927 21.7269C19.6599 22.0941 20.2536 22.0941 20.6169 21.7269L21.7224 20.6215C22.0895 20.2543 22.0895 19.6605 21.7263 19.2933ZM10.1249 15.1253C7.3632 15.1253 5.12495 12.8908 5.12495 10.1252C5.12495 7.36339 7.3593 5.12506 10.1249 5.12506C12.8866 5.12506 15.1248 7.35948 15.1248 10.1252C15.1248 12.8869 12.8905 15.1253 10.1249 15.1253Z"
          fill={fill}
        />
      </g>
      <defs>
        <clipPath id="clip0_440_10200">
          <rect
            width="19.9982"
            height="20.0023"
            fill="white"
            transform="translate(2 2)"
          />
        </clipPath>
      </defs>
    </svg>
  );
};

IcSearch.defaultProps = {
  height: 24,
  width: 24,
  fill: "#68686F",
};

export default IcSearch;
