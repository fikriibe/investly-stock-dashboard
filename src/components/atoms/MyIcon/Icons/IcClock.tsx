import React, { SVGProps } from "react";

const IcClock = (props: SVGProps<SVGSVGElement>) => {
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
      <g clipPath="url(#clip0_419_2336)">
        <path
          d="M12 2C6.47581 2 2 6.47581 2 12C2 17.5242 6.47581 22 12 22C17.5242 22 22 17.5242 22 12C22 6.47581 17.5242 2 12 2ZM14.3024 16.1169L10.746 13.5323C10.621 13.4395 10.5484 13.2944 10.5484 13.1411V6.35484C10.5484 6.08871 10.7661 5.87097 11.0323 5.87097H12.9677C13.2339 5.87097 13.4516 6.08871 13.4516 6.35484V11.9073L16.0121 13.7702C16.2298 13.9274 16.2742 14.2298 16.1169 14.4476L14.9798 16.0121C14.8226 16.2258 14.5202 16.2742 14.3024 16.1169Z"
          fill={fill}
        />
      </g>
      <defs>
        <clipPath id="clip0_419_2336">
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

IcClock.defaultProps = {
  height: 24,
  width: 24,
  fill: "#68686F",
};

export default IcClock;
