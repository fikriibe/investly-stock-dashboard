import { MyText } from "@components/atoms";
import { MyTableColumn } from "@components/molecules/table/config";
import { formatNumberShort, transformMetricName } from "@utils/string";
import { generateColumnNumber } from "@utils/table";

function periodeColumnGenerator(arrayPeriod: number[]) {
  return [
    {
      label: "Periode",
      renderCell: (item) => (
        <MyText variant="paragraph-md">{transformMetricName(item.id)}</MyText>
      ),
      pinLeft: true,
      width: "200px",
    },
    ...arrayPeriod.map((year) => {
      return generateColumnNumber({
        label: `Dec ${year}`,
        align: "right",
        //@ts-ignore
        selector: (item) => item[year],
        renderCell: (val) => (
          <MyText variant="paragraph-md">Rp{formatNumberShort(val)}</MyText>
        ),
        disableSort: true,
      });
    }),
  ] as MyTableColumn<any>[];
}

const dummyBalanceSheet = [
  {
    id: "Cash & ST Invest",
    Dec_20: 12312,
    Dec_21: 120000,
    Dec_22: 130000,
  },
  {
    id: "Current Assets",
    Dec_20: 12312,
    Dec_21: 120000,
    Dec_22: 130000,
  },
  {
    id: "Total Assets",
    Dec_20: 12312,
    Dec_21: 120000,
    Dec_22: 130000,
  },
  {
    id: "Total Liabilities",
    Dec_20: 12312,
    Dec_21: 120000,
    Dec_22: 130000,
  },
  {
    id: "Total Equity",
    Dec_20: 12312,
    Dec_21: 120000,
    Dec_22: 130000,
  },
  {
    id: "Total Debt",
    Dec_20: 12312,
    Dec_21: 120000,
    Dec_22: 130000,
  },
];

const dummyCashflow = [
  {
    id: "Cash Flow Operations",
    Dec_20: 12312,
    Dec_21: 120000,
    Dec_22: 130000,
  },
  {
    id: "Cash From Investing",
    Dec_20: 12312,
    Dec_21: 120000,
    Dec_22: 130000,
  },
  {
    id: "Cash From Financing",
    Dec_20: 12312,
    Dec_21: 120000,
    Dec_22: 130000,
  },
  {
    id: "Free Cash Flow",
    Dec_20: 12312,
    Dec_21: 120000,
    Dec_22: 130000,
  },
];

export { periodeColumnGenerator, dummyBalanceSheet, dummyCashflow };
