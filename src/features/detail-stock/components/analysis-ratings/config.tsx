import { MyIcon, MyText } from "@components/atoms";
import { MyTableColumn } from "@components/molecules/table";
import { formatNumber } from "@utils/string";
import { generateColumnNumber } from "@utils/table";

// TODO: REPLACE TYPE
const analysisColumn: MyTableColumn<any>[] = [
  {
    label: "Company",
    renderCell: (item) => {
      return item?.file_name ? (
        <a
          className="flex items-center gap-2"
          href={item.file_url}
          target="_blank"
        >
          <MyIcon name="arrow-down-line" size={16} fill="primary-300" />
          <MyText variant="paragraph-md" color="text-primary-300">
            {item.file_name}
          </MyText>
        </a>
      ) : (
        <div className="w-40 h-4 rounded-sm bg-neutral-500 animate-pulse" />
      );
    },
    width: "348px",
    onSort: (arr) =>
      arr.sort((a, b) => {
        return a.file_name.localeCompare(b.file_name);
      }),
  },
  generateColumnNumber({
    label: "Target Price",
    selector: (item) => item.target_price,
    renderCell: (item) =>
      item ? (
        <MyText>Rp{formatNumber(item)}</MyText>
      ) : (
        <div className="w-10 h-4 rounded-md bg-neutral-600 animate-pulse" />
      ),
    align: "right",
  }),
  {
    label: "Action",
    renderCell: (item) =>
      item.action ? (
        <MyText
          color={item.action === "BUY" ? "text-success-300" : "text-error-300"}
        >
          {item.action}
        </MyText>
      ) : (
        <div className="w-full justify-end flex flex-row h-4 rounded-sm bg-neutral-500 animate-pulse" />
      ),
    align: "right",
  },
];

export { analysisColumn };
