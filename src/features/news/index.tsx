import React, { useState } from "react"
import { NewsList } from "./components"
import { MyBreadCrumbs, MyPagination } from "@components/molecules"
import { usePathname } from "next/navigation"

const News = () => {
  const paths = usePathname()
  const [activePage, setActivePage] = useState<number>(1)
  const handlePageChange = (page: number) => {
    setActivePage(page)
  }
  return (
    <div className="min-h-screen max-w-[604px] self-center mx-auto py-6">
      <MyBreadCrumbs className="mb-6" paths={paths} />
      <NewsList showButton={false} />
      <div className="w-full flex justify-center items-center">
        <MyPagination
          totalPages={15}
          currentPage={activePage}
          onPageChange={handlePageChange}
        />
      </div>
    </div>
  )
}

export default News
