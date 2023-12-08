import React, { SVGProps } from "react";

const IcChartPie = (props: SVGProps<SVGSVGElement>) => {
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
      <g clipPath="url(#clip0_419_2036)">
        <path
          d="M21.4041 13.1975H12.6802L18.4901 19.1114C18.7122 19.3374 19.0776 19.3557 19.3059 19.1368C20.7287 17.7724 21.7074 15.9331 21.9945 13.8655C22.0438 13.5115 21.7552 13.1975 21.4041 13.1975ZM20.8221 10.7726C20.5191 6.30209 17.0096 2.72976 12.6177 2.4214C12.2824 2.39782 12 2.6856 12 3.02764V11.4012H20.2269C20.5629 11.4012 20.8452 11.1138 20.8221 10.7726ZM10.2353 13.1975V4.31758C10.2353 3.9602 9.92689 3.66644 9.57947 3.71658C5.19823 4.34677 1.84935 8.24281 2.00523 12.912C2.16552 17.7073 6.22176 21.6396 10.935 21.5794C12.7879 21.5558 14.5 20.948 15.9078 19.9317C16.1982 19.7221 16.2173 19.2869 15.9655 19.0305L10.2353 13.1975Z"
          fill={fill}
        />
      </g>
      <defs>
        <clipPath id="clip0_419_2036">
          <rect
            width="20"
            height="19.16"
            fill="white"
            transform="translate(2 2.42004)"
          />
        </clipPath>
      </defs>
    </svg>
  );
};

IcChartPie.defaultProps = {
  height: 24,
  width: 24,
  fill: "#68686F",
};

export default IcChartPie;
