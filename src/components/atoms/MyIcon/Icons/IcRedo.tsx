import React, { SVGProps } from "react";

const IcRedo = (props: SVGProps<SVGSVGElement>) => {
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
      <g clip-path="url(#clip0_440_10007)">
        <path
          d="M12.0183 2.00002C14.6905 2.00481 17.1166 3.0578 18.9078 4.76957L20.3479 3.32945C20.9576 2.71981 22 3.15159 22 4.01376V9.41936C22 9.95384 21.5667 10.3871 21.0323 10.3871H15.6267C14.7645 10.3871 14.3327 9.34473 14.9423 8.73505L16.6258 7.05159C15.3813 5.8863 13.7709 5.24082 12.0601 5.22606C8.33435 5.19388 5.19383 8.209 5.22605 12.0584C5.25661 15.71 8.2171 18.7742 12 18.7742C13.6583 18.7742 15.2257 18.1823 16.4608 17.0986C16.6521 16.9308 16.9409 16.941 17.1208 17.1209L18.7201 18.7201C18.9166 18.9166 18.9069 19.2369 18.7007 19.4231C16.9275 21.0247 14.5777 22 12 22C6.47718 22 2.00004 17.5229 2 12.0001C1.99996 6.4836 6.50185 1.99014 12.0183 2.00002Z"
          fill={fill}
        />
      </g>
      <defs>
        <clipPath id="clip0_440_10007">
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

IcRedo.defaultProps = {
  height: 24,
  width: 24,
  fill: "#68686F",
};

export default IcRedo;
