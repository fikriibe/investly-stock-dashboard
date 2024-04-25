import { MyIcon, MyText } from "@components/atoms";
import { MyTableColumn } from "@components/molecules/table";
import { shortMonth } from "@utils/dateFormat";
import { formatNumber } from "@utils/string";

export type File = {
  name: string;
  position_date: string;
  code: string;
  bank_name: string;
  quantity: number;
  maturity: number;
  rate: number;
  interest: number;
};

export type DummyResponseItem = File & {
  id: string;
};

export const files: DummyResponseItem[] = [
  // {
  //   id: "1",
  //   bank_name: "Bank A",
  //   code: "ABC123",
  //   interest: 100,
  //   maturity: 10000000,
  //   name: "File A",
  //   position_date: "2022-01-01",
  //   quantity: 1,
  //   rate: 100,
  // },
  // {
  //   id: "1",
  //   bank_name: "Bank A",
  //   code: "ABC123",
  //   interest: 100,
  //   maturity: 10000000,
  //   name: "File A",
  //   position_date: "2022-01-01",
  //   quantity: 1,
  //   rate: 100,
  // },
  // {
  //   id: "1",
  //   bank_name: "Bank A",
  //   code: "ABC123",
  //   interest: 100,
  //   maturity: 10000000,
  //   name: "File A",
  //   position_date: "2022-01-01",
  //   quantity: 1,
  //   rate: 100,
  // },
  // {
  //   id: "1",
  //   bank_name: "Bank A",
  //   code: "ABC123",
  //   interest: 100,
  //   maturity: 10000000,
  //   name: "File A",
  //   position_date: "2022-01-01",
  //   quantity: 1,
  //   rate: 100,
  // },
  // {
  //   id: "1",
  //   bank_name: "Bank A",
  //   code: "ABC123",
  //   interest: 100,
  //   maturity: 10000000,
  //   name: "File A",
  //   position_date: "2022-01-01",
  //   quantity: 1,
  //   rate: 100,
  // },
  // {
  //   id: "1",
  //   bank_name: "Bank A",
  //   code: "ABC123",
  //   interest: 100,
  //   maturity: 10000000,
  //   name: "File A",
  //   position_date: "2022-01-01",
  //   quantity: 1,
  //   rate: 100,
  // },
];

export const fileColumn: MyTableColumn<DummyResponseItem>[] = [
  {
    label: "Portfolio Name",
    renderCell: ({ name }) => (
      <div className="flex gap-2 items-center">
        <MyIcon name="arrow-down-line" size={16} fill="primary-300" />
        <MyText variant="paragraph-md" color="text-primary-300">
          {name}
        </MyText>
      </div>
    ),
  },
  {
    label: "Position Date",
    renderCell: ({ position_date }) => (
      <MyText variant="paragraph-md" color="text-neutral-300">
        {shortMonth(position_date)}
      </MyText>
    ),
  },
  {
    label: "Portfolio Code",
    renderCell: ({ code }) => (
      <MyText variant="paragraph-md" color="text-neutral-300">
        {code}
      </MyText>
    ),
  },
  {
    label: "Bank Name",
    renderCell: ({ bank_name }) => (
      <MyText variant="paragraph-md" color="text-neutral-300">
        {bank_name}
      </MyText>
    ),
  },
  {
    label: "Quantity",
    renderCell: ({ quantity }) => (
      <MyText variant="paragraph-md" color="text-neutral-300">
        {quantity}
      </MyText>
    ),
  },
  {
    label: "Maturity",
    renderCell: ({ maturity }) => (
      <MyText variant="paragraph-md" color="text-neutral-300">
        {`Rp${formatNumber(maturity)}`}
      </MyText>
    ),
    align: "right",
  },
  {
    label: "Rate",
    renderCell: ({ rate }) => (
      <MyText variant="paragraph-md" color="text-success-300">
        {`+${rate}%`}
      </MyText>
    ),
  },
  {
    label: "Rate",
    renderCell: ({ interest }) => (
      <MyText variant="paragraph-md" color="text-success-300">
        {`+${interest}%`}
      </MyText>
    ),
  },
];
