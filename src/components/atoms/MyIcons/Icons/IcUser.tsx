import React, { SVGProps } from "react";

const IcUser = (props: SVGProps<SVGAElement>) => {
  const { height, width, fill } = props;

  console.log(fill, "RENDER");

  return (
    <svg
      width={height}
      height={width}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g clip-path="url(#clip0_442_11828)">
        <path
          d="M10 10C12.2094 10 14 8.20937 14 6C14 3.79063 12.2094 2 10 2C7.79063 2 6 3.79063 6 6C6 8.20937 7.79063 10 10 10ZM12.8 11H12.2781C11.5844 11.3188 10.8125 11.5 10 11.5C9.1875 11.5 8.41875 11.3188 7.72188 11H7.2C4.88125 11 3 12.8813 3 15.2V16.5C3 17.3281 3.67188 18 4.5 18H15.5C16.3281 18 17 17.3281 17 16.5V15.2C17 12.8813 15.1187 11 12.8 11Z"
          fill={fill}
        />
      </g>
      <defs>
        <clipPath id="clip0_442_11828">
          <rect
            width="14"
            height="16"
            fill="white"
            transform="translate(3 2)"
          />
        </clipPath>
      </defs>
    </svg>
  );
};

IcUser.defaultProps = {
  height: 24,
  width: 24,
  fill: "#68686F",
};

export default IcUser;
