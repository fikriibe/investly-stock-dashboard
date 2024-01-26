import { MySearchInput } from "@components/molecules";
import { ListGroup } from "flowbite-react";
import { useCallback, useMemo, useState } from "react";
import { useClickOutside } from "src/hooks/useClickOutside";

type Props<T = string> = {
  suggestion: T[];
  onSelectSuggestion: (val: T) => void;
  maxSuggestion: number;
};

function FinacialSearchRow<T extends { label: string }>({
  suggestion,
  onSelectSuggestion,
  maxSuggestion,
}: Props<T>) {
  const [search, setSearch] = useState("");
  const [show, setShow] = useState(false);
  const { componentRef } = useClickOutside(
    useCallback(() => setShow(false), [])
  );

  const onSelect = useCallback(
    (item: T) => () => {
      onSelectSuggestion(item);
      setSearch("");
      setShow(false);
    },
    [onSelectSuggestion]
  );

  const data = useMemo(() => {
    return suggestion.filter((item) =>
      item.label.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, suggestion]);

  return (
    <div ref={componentRef} className="relative max-w-xs">
      <MySearchInput
        size="small"
        placeholder="Search for metric"
        onFocus={() => setShow(true)}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className="absolute top-[100%] w-full z-10">
        {show && !!data.length && (
          <ListGroup>
            {data
              .filter((_, index) => maxSuggestion > index)
              .map((item, index) => (
                <ListGroup.Item
                  key={index}
                  onClick={onSelect(item)}
                  className="[&>button]:text-left"
                >
                  {item.label}
                </ListGroup.Item>
              ))}
          </ListGroup>
        )}
      </div>
    </div>
  );
}

export default FinacialSearchRow;
