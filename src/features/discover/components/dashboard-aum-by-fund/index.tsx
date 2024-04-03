import { MyText } from "@components/atoms";
import { formatNumberShort } from "@utils/string";
import DiscoverAUMAsset from "../discover-aum-asset";

const EXAMPLE_DATA = [
  {
    name: "Equity",
    y: 171560000,
  },
  {
    name: "Pasar Uang",
    y: 143990000,
  },
  {
    name: "Obligasi",
    y: 138930000,
  },
];

const AUMByFund = () => {
  return (
    <div className="border border-neutral-600 rounded-md">
      <MyText variant="heading-md" textClass="m-4">
        Top AUM By Fund
      </MyText>
      <hr className="border-neutral-600" />

      <div className="m-4">
        <DiscoverAUMAsset />

        <ol className="flex flex-col gap-2 mt-8">
          {EXAMPLE_DATA.map((data, index) => (
            <li key={index} className="flex justify-between">
              <MyText variant="heading-xs">{data.name}</MyText>
              <MyText variant="paragraph-sm">
                Rp {formatNumberShort(data.y)}
              </MyText>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
};

export default AUMByFund;
