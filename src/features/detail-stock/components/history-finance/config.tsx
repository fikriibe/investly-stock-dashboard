import { MyText } from "@components/atoms";
import { MyTableColumn } from "@components/molecules/table/config";
import { formatNumberShort, transformMetricName } from "@utils/string";
import { generateColumnNumber } from "@utils/table";
const dummyIncomeCell = [
  "Revenue",
  "Revenue Growth",
  "Ebitda",
  "Ebitda Growth",
  "Ebitda Ratio",
  "Ebitda Ratio Growth",
  "Operating Income",
];

const dummyBalanceCell = [
  "Total Asset",
  "Total Asset Growth",
  "Total Liabilities",
  "Total Liabilities Growth",
  "Total Equity",
  "Total Debt",
  "Total Debt Growth",
];

const dummyCashFlowCell = [
  "Net Income",
  "Net Income Growth",
  "Accounts Receivable",
  "Accounts Receivable Growth",
  "Accounts Payable",
  "Accounts Payable Growth",
  "Dividend Paid",
];

const dummyYears = [2023, 2022, 2021];

function renderDummyCell(dummyCell: string[]) {
  return dummyCell.map((item) => {
    return {
      id: item,
      2023: 0,
      2022: 0,
      2021: 0,
    };
  });
}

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
          <MyText variant="paragraph-md">Rp {formatNumberShort(val)}</MyText>
        ),
        disableSort: true,
      });
    }),
  ] as MyTableColumn<any>[];
}

export {
  periodeColumnGenerator,
  dummyBalanceCell,
  dummyCashFlowCell,
  dummyIncomeCell,
  renderDummyCell,
  dummyYears,
};
