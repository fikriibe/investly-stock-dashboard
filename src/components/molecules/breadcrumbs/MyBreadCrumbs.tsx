import React, { FC } from "react"
import Link from "next/link"
import { MyIcon, MyText } from "@components/atoms"

type MyBreadCrumbsProps = {
  className?: string
  paths: string
}

const MyBreadCrumbs: FC<MyBreadCrumbsProps> = ({ className, paths }) => {
  const pathNames = paths?.split("/").filter((path) => path)

  return (
    <div
      data-testid="my-breadcrumbs"
      className={`flex flex-row items-center ${className}`}
    >
      <Link href={"/"}>
        <MyText variant="paragraph-sm">Dashboard</MyText>
      </Link>
      {pathNames?.length > 0 && (
        <MyIcon name="chevron-right" size={12} className="mx-1" />
      )}
      {pathNames?.map((link, index) => {
        let href = `/${pathNames.slice(0, index + 1).join("/")}`
        let itemLink = link[0].toUpperCase() + link.slice(1, link.length)
        return (
          <React.Fragment key={index}>
            <Link href={href}>
              <MyText variant="paragraph-sm">{itemLink}</MyText>
            </Link>
            {pathNames?.length !== index + 1 && (
              <MyIcon name="chevron-right" size={12} />
            )}
          </React.Fragment>
        )
      })}
    </div>
  )
}

export default MyBreadCrumbs
