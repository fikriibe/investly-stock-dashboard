import { MyLayoutUser } from "@components/template";
import AnalysisRatingFeature from "@features/analytics-rating";

const Page = () => {
  return (
    <MyLayoutUser title="Analysis Rating" desc="Analysis Rating List">
      <AnalysisRatingFeature />
    </MyLayoutUser>
  );
};

export default Page;
