import { FC, memo } from "react";
import Highcharts from "highcharts/highstock";
import HighchartsReact from "highcharts-react-official";
import accessibility from "highcharts/modules/accessibility";

interface Props {
  id: string;
  options: Highcharts.Options;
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

accessibility(Highcharts);

const SDChart: FC<Props> = ({ options, id }) => {
  return (
    <div data-testid={id}>
      <HighchartsReact
        key={id}
        id={id}
        highcharts={Highcharts}
        options={{ ...defaultOptions, ...options }}
      />
    </div>
  );
};

export default memo(SDChart);
