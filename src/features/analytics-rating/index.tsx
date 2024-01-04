import { MyBreadCrumbs } from "@components/molecules";
import AnalysisRatingList from "./components/list";

const AnalysisRatingFeature = () => {
  return (
    <div className="max-w-3xl mx-auto mb-[60px]">
      <MyBreadCrumbs paths="analysis-rating" className="my-6" />
      <AnalysisRatingList page={1} perpage={50} />
    </div>
  );
};

export default AnalysisRatingFeature;
