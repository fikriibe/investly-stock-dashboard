import { MyLayout } from "@components/template"
import NewsPage from "@features/news"

const Page = () => (
  <MyLayout title="News" desc="News List">
    <NewsPage />
  </MyLayout>
)

export default Page
