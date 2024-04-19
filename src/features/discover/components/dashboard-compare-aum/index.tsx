import { MyFilter, MyText } from "@components/atoms";
import DiscoverAUMAsset from "../discover-aum-asset";

const DashboardCompareAUM = () => {
  const options = ["1M", "3M", "6M", "9M", "Last Year"];
  return (
    <div className="border border-neutral-600 rounded-xl h-full">
      <MyText variant="heading-md" textClass="m-4">
        AUM Compare by Fund
      </MyText>
      <hr className="border-neutral-600" />
      <div className="m-4 flex flex-col">
        <div className="flex gap-2 mb-4">
          {options.map((item, index) => (
            <MyFilter key={item} active={!index}>
              {item}
            </MyFilter>
          ))}
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-10 flex-1">
          <div className="flex flex-col items-center">
            <MyText variant="heading-xs">Current</MyText>
            <MyText variant="paragraph-sm" textClass="mt-1 mb-auto">
              23 Jan 2024
            </MyText>
            <DiscoverAUMAsset />
          </div>
          <div className="flex flex-col items-center">
            <MyText variant="heading-xs">Compared Date</MyText>
            <MyText variant="paragraph-sm" textClass="mt-1 mb-auto">
              23 Dec 2023
            </MyText>
            <DiscoverAUMAsset />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardCompareAUM;
