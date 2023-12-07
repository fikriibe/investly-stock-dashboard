import React, { FC, useMemo, useEffect, useState } from "react"
import { MyIcon, MyText } from "@components/atoms"
import { TWColor } from "@type/general"

interface MyPaginationProps {
  currentPage?: number
  totalPages: number
  onPageChange?: (page: number) => void
}

const MyPagination: FC<MyPaginationProps> = ({
  totalPages,
  currentPage = 1,
  onPageChange,
}) => {
  const [rightButtonState, setRightButtonState] = useState(false)
  const [leftButtonState, setLeftButtonState] = useState(false)
  const showEllipsis = totalPages > 7
  const pageArray = useMemo(() => {
    let pagesToShow = []
    if (showEllipsis) {
      switch (true) {
        case currentPage <= 4:
          pagesToShow = [
            ...Array.from({ length: 5 }, (_, index) => index + 1),
            "ellipsis",
            totalPages,
          ]
          break
        case currentPage > 4 && currentPage <= totalPages - 4:
          pagesToShow = [
            1,
            "ellipsis",
            currentPage - 1,
            currentPage,
            currentPage + 1,
            "ellipsis",
            totalPages,
          ]
          break
        case currentPage >= totalPages - 4:
          pagesToShow = [
            1,
            "ellipsis",
            ...Array.from(
              { length: 4 },
              (_, index) => totalPages - (index + 1)
            ).reverse(),
            totalPages,
          ]
          break
        default:
          pagesToShow = Array.from(
            { length: totalPages },
            (_, index) => index + 1
          )
          break
      }
    } else {
      pagesToShow = Array.from({ length: totalPages }, (_, index) => index + 1)
    }
    return pagesToShow
  }, [currentPage, showEllipsis, totalPages])

  const handleClickItem = (idx: number) => {
    onPageChange?.(idx)
  }

  const handleClickLeft = () => {
    onPageChange?.(currentPage - 1)
  }

  const handleClickRight = () => {
    onPageChange?.(currentPage + 1)
  }

  useEffect(() => {
    if (currentPage === 1) {
      setLeftButtonState(true)
    } else {
      setLeftButtonState(false)
    }
    if (currentPage === totalPages) {
      setRightButtonState(true)
    } else {
      setRightButtonState(false)
    }
  }, [currentPage, totalPages])

  return (
    <div
      data-testid="my-pagination"
      className="flex flex-row rounded-full border border-neutral-600 w-fit overflow-hidden"
    >
      <ChevronButton
        direction="left"
        onClick={handleClickLeft}
        disabled={leftButtonState}
      />
      {pageArray?.map((item, idx) => {
        const buttonStyle = getItemStyle(currentPage, Number(item))
        const onClickItem = () => handleClickItem(Number(item))
        const isElipsis = item === "ellipsis"
        return (
          <button
            data-testid="page-button"
            onClick={onClickItem}
            key={idx}
            className={`h-8 w-8 flex items-center disabled:bg-surface hover:bg-neutral-700 justify-center ${buttonStyle.background}`}
            disabled={isElipsis}
          >
            <MyText
              variant="button-sm"
              color={buttonStyle.text as `text-${TWColor}`}
            >
              {isElipsis ? "..." : item}
            </MyText>
          </button>
        )
      })}
      <ChevronButton
        direction="right"
        onClick={handleClickRight}
        disabled={rightButtonState}
      />
    </div>
  )
}

const ChevronButton = ({
  direction,
  onClick,
  disabled,
}: {
  direction: "right" | "left"
  onClick?: () => void
  disabled?: boolean
}) => {
  const icon = direction === "right" ? "chevron-right" : "chevron-left"
  return (
    <button
      data-testid={`${icon}-button`}
      onClick={onClick}
      disabled={disabled}
      className="h-8 w-8 flex items-center justify-center disabled:opacity-30 hover:bg-neutral-700"
    >
      <MyIcon name={icon} size={12} />
    </button>
  )
}

const getItemStyle = (currentPage: number, idx: number) => {
  if (currentPage === idx) {
    return {
      background: "bg-neutral-700",
      text: "text-primary-300",
    }
  }
  return {
    background: "",
    text: "text-neutral-100",
  }
}

export default MyPagination
