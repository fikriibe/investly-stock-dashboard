import React, { SVGProps } from "react";

const IcCompas = (props: SVGProps<SVGSVGElement>) => {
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
      <g clipPath="url(#clip0_419_2211)">
        <path
          d="M11.1164 11.116C10.6281 11.6043 10.6281 12.3957 11.1164 12.8836C11.6043 13.3719 12.3961 13.3719 12.884 12.8836C13.3723 12.3953 13.3723 11.6039 12.884 11.116C12.3957 10.6281 11.6043 10.6281 11.1164 11.116ZM12 2.3125C6.64961 2.3125 2.3125 6.64961 2.3125 12C2.3125 17.3504 6.64961 21.6875 12 21.6875C17.3504 21.6875 21.6875 17.3504 21.6875 12C21.6875 6.64961 17.3504 2.3125 12 2.3125ZM16.9273 8.0957L14.3504 13.7344C14.2257 14.0071 14.0071 14.2257 13.7344 14.3504L8.09609 16.9273C7.4457 17.2246 6.77539 16.5543 7.07266 15.9039L9.65 10.2652C9.77464 9.99254 9.99333 9.77386 10.266 9.64922L15.9043 7.07227C16.5547 6.77539 17.2246 7.44531 16.9273 8.0957Z"
          fill={fill}
        />
      </g>
      <defs>
        <clipPath id="clip0_419_2211">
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

IcCompas.defaultProps = {
  height: 24,
  width: 24,
  fill: "#68686F",
};

export default IcCompas;
