import { MyLayoutUser } from "@components/template";
import NewsPage from "@features/news";

const Page = () => (
  <MyLayoutUser title="News" desc="News List">
    <NewsPage />
  </MyLayoutUser>
);

export default Page;
