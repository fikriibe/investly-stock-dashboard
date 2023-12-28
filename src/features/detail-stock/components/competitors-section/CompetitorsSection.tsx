import React, { FC } from "react";
import CompetitorsChart from "./CompetitorsChart";
import { MyText } from "@components/atoms";
import { getTwColor } from "@utils/color";

type Props = {
  title?: string;
};
const CompetitorsSection: FC<Props> = ({ title }) => {
  return (
    <div className="rounded-[12px] border border-neutral-600 my-4 p-4">
      <MyText variant="heading-md">{`${title ?? "Stock"} Competitors`}</MyText>
      <div className="flex w-full justify-between mt-4">
        <CompetitorsChart
          categories={["Dividend", "Value", "Future", "Past", "Health"]}
          data={[5, 10, 15, 25, 20]}
          color={getTwColor("secondary-500")}
          stock={{
            name: "Bank Rakyat Indonesia",
            code: "BBRI",
            value: 810,
          }}
        />
        <CompetitorsChart
          categories={["Dividend", "Value", "Future", "Past", "Health"]}
          data={[5, 10, 15, 25, 20]}
          color={getTwColor("success-500")}
          stock={{
            name: "Bank Rakyat Indonesia",
            code: "BBRI",
            value: 810,
          }}
        />
        <CompetitorsChart
          categories={["Dividend", "Value", "Future", "Past", "Health"]}
          data={[5, 10, 15, 25, 20]}
          color={getTwColor("error-500")}
          stock={{
            name: "Bank Rakyat Indonesia",
            code: "BBRI",
            value: 810,
          }}
        />
        <CompetitorsChart
          categories={["Dividend", "Value", "Future", "Past", "Health"]}
          data={[5, 10, 15, 25, 20]}
          color={getTwColor("primary-500")}
          stock={{
            name: "Bank Rakyat Indonesia",
            code: "BBRI",
            value: 810,
          }}
        />
        <CompetitorsChart
          categories={["Dividend", "Value", "Future", "Past", "Health"]}
          data={[5, 10, 15, 25, 20]}
          color={getTwColor("primary-500")}
          stock={{
            name: "Bank Rakyat Indonesia",
            code: "BBRI",
            value: 810,
          }}
        />
      </div>
    </div>
  );
};

export default CompetitorsSection;
