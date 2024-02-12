import { MyButton, MyText } from "@components/atoms";
import MyIcon, { IconName } from "@components/atoms/MyIcon/MyIcon";
import { getColorForValue, getTwColor } from "@utils/color";
import { formatNumber, formatSymbolPercentage } from "@utils/string";
import { FC } from "react";

export type Column<T> = {
  label: string;
  renderHeader?: FC<{ label: string }>;
  renderCell?: FC<T>;
  minWidth?: number;
  width?: number;
  search?: {
    onFilter: (q: string, data: T) => boolean;
    placeholder: string;
    startIcon?: IconName;
  };
};

// TODO: CAN DELETE
export type Dummy = {
  id: number;
  code: string;
  name: string;
  price: number;
  pricePercentage: number;
  fair: number;
  fairPercentage: number;
};

function randomPercentage() {
  return Math.random() * 200 - 100;
}

function randomAmount() {
  return Math.random() * 10000;
}

export const data = [
  {
    code: "BBCA",
    name: "Bank Central Asia",
  },
  {
    code: "BBRI",
    name: "Bank Rakyat Indonesia",
  },
  {
    code: "BMRI",
    name: "Bank Mandiri",
  },
  {
    code: "BBNI",
    name: "Bank Negara Indonesia",
  },
  {
    code: "BRIS",
    name: "Bank Syariah Indonesia",
  },
  {
    code: "BBHI",
    name: "Allo Bank Indonesia",
  },
  {
    code: "BBTN",
    name: "Bank Tabungan Negara",
  },
].map<Dummy>((item, id) => ({
  ...item,
  id,
  price: randomAmount(),
  fair: randomAmount(),
  pricePercentage: randomPercentage(),
  fairPercentage: randomPercentage(),
}));

export const column: Column<Dummy>[] = [
  {
    label: "Name",
    renderCell: ({ code, name }) => (
      <div>
        <MyText variant="heading-sm">{code}</MyText>
        <MyText variant="paragraph-sm">{name}</MyText>
      </div>
    ),
    search: {
      placeholder: "Search value",
      onFilter: (q, { code, name }) => {
        q = q.toLocaleLowerCase();
        return (
          code.toLocaleLowerCase().includes(q) ||
          name.toLocaleLowerCase().includes(q)
        );
      },
      startIcon: "search",
    },
  },
  {
    label: "add",
    renderHeader: () => (
      <MyButton isIcon variant="primary" color="primary" size="x-small">
        <MyIcon
          name="plus"
          fill={getTwColor("neutral-700")}
          width={12}
          height={12}
        />
      </MyButton>
    ),
    width: 60,
  },
  {
    label: "Price",
    renderCell: ({ price, pricePercentage }) => (
      <div className="flex items-center justify-between">
        <MyText variant="paragraph-md">Rp {formatNumber(price)}</MyText>
        <MyText
          variant="paragraph-sm"
          color={getColorForValue(pricePercentage)}
        >
          {formatSymbolPercentage(pricePercentage)}
        </MyText>
      </div>
    ),
    search: {
      placeholder: "> #",
      onFilter: () => true,
    },
  },
  {
    label: "Fair Value",
    renderCell: ({ fair, fairPercentage }) => (
      <div className="flex items-center justify-between">
        <MyText variant="paragraph-md">Rp {formatNumber(fair)}</MyText>
        <MyText variant="paragraph-sm" color={getColorForValue(fairPercentage)}>
          {formatSymbolPercentage(fairPercentage)}
        </MyText>
      </div>
    ),
    search: {
      placeholder: "> #",
      onFilter: () => true,
    },
  },
];
