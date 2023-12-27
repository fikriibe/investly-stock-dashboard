import { MyText } from "@components/atoms";
import { StockType } from "@infra/services/stock/type";
import { TextVariant } from "@type/general";
import { shortMonth } from "@utils/dateFormat";
import { Table } from "flowbite-react";
import { Fragment, memo } from "react";

interface Props {
  data: StockType.FinancialAsset.Item[];
}

const row: { title?: string; variant?: TextVariant; data?: string }[] = [
  {
    title: "Equity",
    variant: "heading-sm",
    data: "-",
  },
  {
    title: "Cost of Equity",
    data: "-",
  },
  {
    title: "Weight of Equity",
    data: "-",
  },
  {
    title: "+ Debt",
    variant: "heading-sm",
  },
  {
    title: "Cost of Debt",
    data: "-",
  },
  {
    title: "Weight of Debt",
    data: "-",
  },
  {
    title: "+ Preferred Equity",
    variant: "heading-sm",
  },
  {
    title: "Cost of Pref Equity",
    data: "-",
  },
  {
    title: "Weight of Pref Equity",
    data: "-",
  },
  {},
  {
    title: "WACC",
    data: "-",
    variant: "heading-sm",
  },
];

const FinancialAssetCapitalTable = ({ data }: Props) => {
  return (
    <Table
      theme={{ root: { shadow: "bg-transparent", wrapper: "overflow-auto" } }}
    >
      <Table.Head className="[&_th]:dark:bg-transparent [&_th:nth-child(n)]:border-b [&_th:nth-child(n)]:border-b-neutral-700 normal-case">
        <Table.HeadCell className="!border-b-0">Period</Table.HeadCell>
        {data.map(({ date, period, id }) => (
          <Table.HeadCell colSpan={2} key={`head-${id}`}>
            {shortMonth(date)} | {period}
          </Table.HeadCell>
        ))}
      </Table.Head>
      <Table.Head className="[&_th]:dark:bg-transparent border-b border-b-neutral-700 normal-case">
        <Table.HeadCell />
        {data.map(({ id }) => (
          <Fragment key={`head-item-${id}`}>
            <Table.HeadCell>Millions</Table.HeadCell>
            <Table.HeadCell>% of Total</Table.HeadCell>
          </Fragment>
        ))}
      </Table.Head>
      <Table.Body className="[&>tr]:border-b [&>tr]:border-b-neutral-700">
        {row.map(({ title, variant, data: isData }) => (
          <Table.Row key={title} className="[&>td]:h-[52px] [&>td]:py-[0px]">
            <Table.Cell>
              <MyText textClass="w-[280px]" variant={variant}>
                {title}
              </MyText>
            </Table.Cell>
            {!!isData &&
              data.map(({ id }) => (
                <Fragment key={`cell-item-${id}`}>
                  <Table.Cell>
                    <MyText variant={variant}>-</MyText>
                  </Table.Cell>
                  <Table.Cell>
                    <MyText variant={variant}>-</MyText>
                  </Table.Cell>
                </Fragment>
              ))}
          </Table.Row>
        ))}
      </Table.Body>
    </Table>
  );
};

export default memo(FinancialAssetCapitalTable);
