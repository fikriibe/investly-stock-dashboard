import React, { SVGProps } from "react";

const IcPlusCircle = (props: SVGProps<SVGSVGElement>) => {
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
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22ZM13.2857 10.7143H17.1429C17.6162 10.7143 18 11.0981 18 11.5714V12.4286C18 12.9019 17.6162 13.2857 17.1429 13.2857H13.2857V17.1429C13.2857 17.6162 12.9019 18 12.4286 18H11.5714C11.0981 18 10.7143 17.6162 10.7143 17.1429V13.2857H6.85714C6.38384 13.2857 6 12.9019 6 12.4286V11.5714C6 11.0981 6.38384 10.7143 6.85714 10.7143H10.7143V6.85714C10.7143 6.38384 11.0981 6 11.5714 6H12.4286C12.9019 6 13.2857 6.38384 13.2857 6.85714V10.7143Z"
        fill={fill}
      />
    </svg>
  );
};

IcPlusCircle.defaultProps = {
  height: 24,
  width: 24,
  fill: "#68686F",
};

export default IcPlusCircle;
