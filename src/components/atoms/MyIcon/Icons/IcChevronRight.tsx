import React, { SVGProps } from "react"

const IcChevronRight = (props: SVGProps<SVGSVGElement>) => {
  const { height, width, fill } = props
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <g clip-path="url(#clip0_418_1869)">
        <path
          d="M17.7453 12.7772L8.84449 21.678C8.41522 22.1073 7.71925 22.1073 7.29002 21.678L6.25188 20.6399C5.82333 20.2114 5.82251 19.5168 6.25005 19.0873L13.3041 12L6.25005 4.91274C5.82251 4.48319 5.82333 3.78864 6.25188 3.36009L7.29002 2.32196C7.71929 1.89268 8.41526 1.89268 8.84449 2.32196L17.7453 11.2228C18.1746 11.652 18.1746 12.348 17.7453 12.7772Z"
          fill={fill}
        />
      </g>
      <defs>
        <clipPath id="clip0_418_1869">
          <rect
            width="12.1373"
            height="20"
            fill="white"
            transform="translate(5.92993 2)"
          />
        </clipPath>
      </defs>
    </svg>
  )
}

IcChevronRight.defaultProps = {
  height: 24,
  width: 24,
  fill: "#68686F",
}

export default IcChevronRight
