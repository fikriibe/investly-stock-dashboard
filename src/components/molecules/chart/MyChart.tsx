import { FC, HTMLAttributes, memo } from "react";
import Highcharts from "highcharts/highstock";
import HighchartsMore from "highcharts/highcharts-more";
import HighchartsReact from "highcharts-react-official";
import accessibility from "highcharts/modules/accessibility";

interface Props {
  id: string;
  options: Highcharts.Options;
  className?: HTMLAttributes<HTMLDivElement>["className"];
  highcharts?: typeof Highcharts;
}

export const defaultOptions: Highcharts.Options = {
  legend: {
    enabled: false,
  },
  credits: {
    enabled: false,
  },
  yAxis: {
    title: { text: "" },
  },
  title: {
    text: "",
  },
};

if (typeof Highcharts === "object") {
  accessibility(Highcharts); // Execute the bell curve module
  HighchartsMore(Highcharts);
}

const SDChart: FC<Props> = ({
  options,
  id,
  className,
  highcharts = Highcharts,
}) => {
  return (
    <div data-testid={id} className={className}>
      <HighchartsReact
        key={id}
        id={id}
        highcharts={highcharts}
        options={{ ...defaultOptions, ...options }}
      />
    </div>
  );
};

export default memo(SDChart);
