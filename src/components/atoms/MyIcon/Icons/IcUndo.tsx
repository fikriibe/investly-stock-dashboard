import { SVGProps } from "react";

const IcUndo = (props: SVGProps<SVGSVGElement>) => {
  const { height, width, fill, ...otherProps } = props;
  return (
    <svg width={width} height={height} viewBox="0 0 24 24" fill="none" {...otherProps}>
      <g clip-path="url(#clip0_10607_9331)">
        <path
          d="M11.9817 2.00002C9.30952 2.00481 6.88335 3.0578 5.09214 4.76957L3.65206 3.32949C3.04238 2.71981 2 3.15159 2 4.01376V9.41936C2 9.95384 2.43327 10.3871 2.96774 10.3871H8.37335C9.23552 10.3871 9.6673 9.34473 9.05766 8.73505L7.37419 7.05159C8.61871 5.8863 10.2291 5.24082 11.9399 5.22606C15.6656 5.19388 18.8062 8.209 18.774 12.0584C18.7434 15.71 15.7829 18.7742 12 18.7742C10.3417 18.7742 8.77431 18.1823 7.53911 17.0986C7.34786 16.9308 7.05903 16.941 6.87911 17.1209L5.27984 18.7201C5.08339 18.9166 5.0931 19.2369 5.29927 19.4231C7.0725 21.0247 9.42234 22 12 22C17.5228 22 22 17.5229 22 12.0001C22 6.4836 17.4981 1.99014 11.9817 2.00002Z"
          fill={fill}
        />
      </g>
      <defs>
        <clipPath id="clip0_10607_9331">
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

IcUndo.defaultProps = {
  height: 24,
  width: 24,
  fill: "#68686F",
};

export default IcUndo;
