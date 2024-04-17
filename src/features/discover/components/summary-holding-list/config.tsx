import { MyText } from "@components/atoms";
import { MyTableColumn } from "@components/molecules/table";

type Selections<T> = {
  value: T;
  label: string;
};

type NameValues =
  | "securities-name"
  | "issuer-name"
  | "securities-value"
  | "issuer-value";

type AumValues = "aum" | "total";
type CountFilter = "10" | "20" | "30";

export type DummyResponse = {
  name: string;
  code: string;
  type: string;
  country: string;
  sector: string;
  quantity: number;
  price: number;
  cost: number;
  value: number;
  interest: number;
  percentage: number;
  maturity: number;
  coupon: number;
  duration: number;
  ytm: number;
  ttm: number;
  ey: number;
};

export type DummyResponseItem = DummyResponse & {
  id: string;
};

export const dummyData: DummyResponseItem[] = [
  {
    id: "1",
    name: "dummy",
    code: "dummy",
    type: "dummy",
    country: "dummy",
    sector: "dummy",
    quantity: 1,
    price: 1,
    cost: 1,
    value: 1,
    interest: 1,
    percentage: 1,
    maturity: 1,
    coupon: 1,
    duration: 1,
    ytm: 1,
    ttm: 1,
    ey: 1,
  },
  {
    id: "1",
    name: "dummy",
    code: "dummy",
    type: "dummy",
    country: "dummy",
    sector: "dummy",
    quantity: 1,
    price: 1,
    cost: 1,
    value: 1,
    interest: 1,
    percentage: 1,
    maturity: 1,
    coupon: 1,
    duration: 1,
    ytm: 1,
    ttm: 1,
    ey: 1,
  },
  {
    id: "1",
    name: "dummy",
    code: "dummy",
    type: "dummy",
    country: "dummy",
    sector: "dummy",
    quantity: 1,
    price: 1,
    cost: 1,
    value: 1,
    interest: 1,
    percentage: 1,
    maturity: 1,
    coupon: 1,
    duration: 1,
    ytm: 1,
    ttm: 1,
    ey: 1,
  },
  {
    id: "1",
    name: "dummy",
    code: "dummy",
    type: "dummy",
    country: "dummy",
    sector: "dummy",
    quantity: 1,
    price: 1,
    cost: 1,
    value: 1,
    interest: 1,
    percentage: 1,
    maturity: 1,
    coupon: 1,
    duration: 1,
    ytm: 1,
    ttm: 1,
    ey: 1,
  },
  {
    id: "1",
    name: "dummy",
    code: "dummy",
    type: "dummy",
    country: "dummy",
    sector: "dummy",
    quantity: 1,
    price: 1,
    cost: 1,
    value: 1,
    interest: 1,
    percentage: 1,
    maturity: 1,
    coupon: 1,
    duration: 1,
    ytm: 1,
    ttm: 1,
    ey: 1,
  },
];

export const tableColumn: MyTableColumn<DummyResponseItem>[] = [
  {
    label: "Name",
    renderCell: (val) => <MyText>{val.name}</MyText>,
  },
  {
    label: "Code",
    renderCell: (val) => <MyText>{val.code}</MyText>,
  },
  {
    label: "Type",
    renderCell: (val) => <MyText>{val.type}</MyText>,
  },
  {
    label: "Country",
    renderCell: (val) => <MyText>{val.country}</MyText>,
  },
  {
    label: "Sector",
    renderCell: (val) => <MyText>{val.sector}</MyText>,
  },
  {
    label: "Quantity",
    renderCell: (val) => <MyText>{val.quantity}</MyText>,
  },
  {
    label: "Price",
    renderCell: (val) => <MyText>{val.price}</MyText>,
  },
  {
    label: "Cost",
    renderCell: (val) => <MyText>{val.cost}</MyText>,
  },
  {
    label: "Value",
    renderCell: (val) => <MyText>{val.value}</MyText>,
  },
  {
    label: "Interest",
    renderCell: (val) => <MyText>{val.interest}</MyText>,
  },
  {
    label: "%",
    renderCell: (val) => <MyText>{val.percentage}</MyText>,
  },
  {
    label: "Maturity",
    renderCell: (val) => <MyText>{val.maturity}</MyText>,
  },
  {
    label: "Coupon",
    renderCell: (val) => <MyText>{val.coupon}</MyText>,
  },
  {
    label: "Duration",
    renderCell: (val) => <MyText>{val.duration}</MyText>,
  },
  {
    label: "YTM",
    renderCell: (val) => <MyText>{val.ytm}</MyText>,
  },
  {
    label: "TTM",
    renderCell: (val) => <MyText>{val.ttm}</MyText>,
  },
  {
    label: "EY",
    renderCell: (val) => <MyText>{val.ey}</MyText>,
  },
];

export const nameOption: Selections<NameValues>[] = [
  {
    label: "Securities Name",
    value: "securities-name",
  },
  {
    label: "Issuer Name",
    value: "issuer-name",
  },
  {
    label: "Securities Value",
    value: "securities-value",
  },
  {
    label: "Issuer Value",
    value: "issuer-value",
  },
];

export const valueOption: Selections<AumValues>[] = [
  {
    label: "AUM",
    value: "aum",
  },
  {
    label: "Total",
    value: "total",
  },
];

export const byBiggestOption: Selections<CountFilter>[] = [
  {
    label: "10",
    value: "10",
  },
  {
    label: "20",
    value: "20",
  },
  {
    label: "30",
    value: "30",
  },
];
