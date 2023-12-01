import React, { SVGProps } from "react"

const IcBolt = (props: SVGProps<SVGSVGElement>) => {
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
      <path
        d="M16.8996 3.74248C17.1301 3.20734 16.9582 2.58236 16.4856 2.23863C16.0129 1.89489 15.3684 1.92614 14.927 2.30894L4.92739 11.0586C4.53677 11.4024 4.39615 11.9531 4.57974 12.4375C4.76333 12.9218 5.23206 13.25 5.75157 13.25H10.1069L7.10309 20.2575C6.87263 20.7927 7.0445 21.4176 7.51714 21.7614C7.98978 22.1051 8.63429 22.0739 9.07568 21.6911L19.0753 12.9414C19.4659 12.5976 19.6066 12.0469 19.423 11.5625C19.2394 11.0782 18.7746 10.754 18.2511 10.754H13.8958L16.8996 3.74248Z"
        fill={fill}
      />
    </svg>
  )
}

IcBolt.defaultProps = {
  height: 24,
  width: 24,
  fill: "#68686F",
}

export default IcBolt
