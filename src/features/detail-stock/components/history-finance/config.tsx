import { MyText } from "@components/atoms";
import { MyTableColumn } from "@components/molecules/table/config";
import { formatNumberShort } from "@utils/string";
import { generateColumnNumber } from "@utils/table";

const MONTH = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "Mei",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Okt",
  "Nov",
  "Des",
];
function periodeColumnGenerator(year: string) {
  return [
    {
      label: "Periode",
      renderCell: (item) => <MyText variant="paragraph-md">{item.id}</MyText>,
      pinLeft: true,
      width: "200px",
    },
    ...MONTH.map((month) => {
      return generateColumnNumber({
        label: `${month} ${year}`,
        align: "right",
        //@ts-ignore
        selector: (item) => item[month],
        renderCell: (val) => (
          <MyText variant="paragraph-md">Rp{formatNumberShort(val)}</MyText>
        ),
        disableSort: true,
      });
    }),
  ] as MyTableColumn<any>[];
}

const dummyIncomeStatement = [
  {
    id: "Revenue",
    Jan: 12312,
    Feb: 120000,
    Mar: 130000,
    May: 12312,
    Jun: 24123,
    Jul: 41234,
    Sep: 12412,
  },
  {
    id: "Operating Income",
    Jan: 12312,
    Feb: 120000,
    Mar: 130000,
    May: 12312,
    Jun: 24123,
    Jul: 41234,
    Sep: 12412,
  },
  {
    id: "Net Profit",
    Jan: 12312,
    Feb: 120000,
    Mar: 130000,
    May: 12312,
    Jun: 24123,
    Jul: 41234,
    Sep: 12412,
  },
  {
    id: "Diluted EPS",
    Jan: 12312,
    Feb: 120000,
    Mar: 130000,
    May: 12312,
    Jun: 24123,
    Jul: 41234,
    Sep: 12412,
  },
  {
    id: "EBITDA",
    Jan: 12312,
    Feb: 120000,
    Mar: 130000,
    May: 12312,
    Jun: 24123,
    Jul: 41234,
    Sep: 12412,
  },
];

const dummyBalanceSheet = [
  {
    id: "Cash & ST Invest",
    Jan: 12312,
    Feb: 120000,
    Mar: 130000,
    May: 12312,
    Jun: 24123,
    Jul: 41234,
    Sep: 12412,
  },
  {
    id: "Current Assets",
    Jan: 12312,
    Feb: 120000,
    Mar: 130000,
    May: 12312,
    Jun: 24123,
    Jul: 41234,
    Sep: 12412,
  },
  {
    id: "Total Assets",
    Jan: 12312,
    Feb: 120000,
    Mar: 130000,
    May: 12312,
    Jun: 24123,
    Jul: 41234,
    Sep: 12412,
  },
  {
    id: "Total Liabilities",
    Jan: 12312,
    Feb: 120000,
    Mar: 130000,
    May: 12312,
    Jun: 24123,
    Jul: 41234,
    Sep: 12412,
  },
  {
    id: "Total Equity",
    Jan: 12312,
    Feb: 120000,
    Mar: 130000,
    May: 12312,
    Jun: 24123,
    Jul: 41234,
    Sep: 12412,
  },
  {
    id: "Total Debt",
    Jan: 12312,
    Feb: 120000,
    Mar: 130000,
    May: 12312,
    Jun: 24123,
    Jul: 41234,
    Sep: 12412,
  },
];

const dummyCashflow = [
  {
    id: "Cash Flow Operations",
    Jan: 12312,
    Feb: 120000,
    Mar: 130000,
    May: 12312,
    Jun: 24123,
    Jul: 41234,
    Sep: 12412,
  },
  {
    id: "Cash From Investing",
    Jan: 12312,
    Feb: 120000,
    Mar: 130000,
    May: 12312,
    Jun: 24123,
    Jul: 41234,
    Sep: 12412,
  },
  {
    id: "Cash From Financing",
    Jan: 12312,
    Feb: 120000,
    Mar: 130000,
    May: 12312,
    Jun: 24123,
    Jul: 41234,
    Sep: 12412,
  },
  {
    id: "Free Cash Flow",
    Jan: 12312,
    Feb: 120000,
    Mar: 130000,
    May: 12312,
    Jun: 24123,
    Jul: 41234,
    Sep: 12412,
  },
];

export {
  periodeColumnGenerator,
  dummyIncomeStatement,
  dummyBalanceSheet,
  dummyCashflow,
};
