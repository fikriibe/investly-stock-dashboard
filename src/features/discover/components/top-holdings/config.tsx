import { MyText } from "@components/atoms";
import { MyTableColumn } from "@components/molecules/table";
import { formatNumber, monetaryUnitFormat } from "@utils/string";

export type DummyResponse = {
  company: string;
  quantity: number;
  price: number;
  market_cap: number;
  change_percentage: number;
};

export type DummyResponseItem = DummyResponse & {
  id: string;
};

export const dummyData: DummyResponseItem[] = [
  {
    id: "1",
    company: "BBCA",
    quantity: 2000000,
    price: 9600,
    market_cap: 144012441240123,
    change_percentage: 1.41,
  },
  {
    id: "2",
    company: "BBRI",
    quantity: 2020000,
    price: 5000,
    market_cap: 144012441240123,
    change_percentage: 2.4,
  },
  {
    id: "3",
    company: "BMRI",
    quantity: 2030000,
    price: 4500,
    market_cap: 144012441240123,
    change_percentage: 3.4,
  },
  {
    id: "4",
    company: "TLKM",
    quantity: 2000020,
    price: 2400,
    market_cap: 144012441240123,
    change_percentage: 5.1,
  },
  {
    id: "5",
    company: "ASII",
    quantity: 2000001,
    price: 1200,
    market_cap: 144012441240123,
    change_percentage: 2.4,
  },
  {
    id: "6",
    company: "TLKM",
    quantity: 2000020,
    price: 2400,
    market_cap: 144012441240123,
    change_percentage: 5.1,
  },
  {
    id: "7",
    company: "ASII",
    quantity: 2000001,
    price: 1200,
    market_cap: 144012441240123,
    change_percentage: 2.4,
  },
  {
    id: "5",
    company: "ASII",
    quantity: 2000001,
    price: 1200,
    market_cap: 144012441240123,
    change_percentage: 2.4,
  },
  {
    id: "6",
    company: "TLKM",
    quantity: 2000020,
    price: 2400,
    market_cap: 144012441240123,
    change_percentage: 5.1,
  },
  {
    id: "7",
    company: "ASII",
    quantity: 2000001,
    price: 1200,
    market_cap: 144012441240123,
    change_percentage: 2.4,
  },
];

export const tableColumn: MyTableColumn<DummyResponseItem>[] = [
  {
    label: "Company",
    renderCell: ({ company }) => (
      <MyText variant="paragraph-md" color="text-primary-300">
        {company}
      </MyText>
    ),
  },
  {
    label: "Quantity",
    renderCell: ({ quantity }) => (
      <MyText variant="paragraph-md">{`Rp${formatNumber(quantity)}`}</MyText>
    ),
    onSort: (data) => data.sort((a, b) => a.quantity - b.quantity),
    align: "right",
  },
  {
    label: "Price",
    renderCell: ({ price }) => (
      <MyText variant="paragraph-md">{`Rp${formatNumber(price)}`}</MyText>
    ),
    onSort: (data) => data.sort((a, b) => a.price - b.price),
    align: "right",
  },
  {
    label: "Market Cap",
    renderCell: ({ market_cap }) => (
      <MyText variant="paragraph-md">{`Rp${monetaryUnitFormat(
        market_cap,
        "billion"
      )} B`}</MyText>
    ),
    onSort: (data) => data.sort((a, b) => a.market_cap - b.market_cap),
    align: "right",
  },
  {
    label: "Change",
    renderCell: ({ change_percentage }) => (
      <MyText variant="paragraph-md" color="text-success-300">{`%${formatNumber(
        change_percentage
      )}`}</MyText>
    ),
    onSort: (data) =>
      data.sort((a, b) => a.change_percentage - b.change_percentage),
    align: "right",
  },
];
