import { useMemo, useState, useCallback } from "react";
export default function usePopupIndex() {
  const [selectedIndex, setSelectedIndex] = useState<string[]>([]);
  const saveAddedIndex = useCallback(() => {
    //TODO: CALL API SAVE INDEX
    console.log(selectedIndex);
  }, [selectedIndex]);

  const getStateSelected = useCallback(
    (id: string) => {
      return selectedIndex.includes(id);
    },
    [selectedIndex]
  );

  const actionItemIndex = useCallback(
    (id: string) => {
      if (getStateSelected(id)) {
        setSelectedIndex((prev) => prev.filter((item) => item !== id));
        return;
      }
      setSelectedIndex((prev) => [...prev, id]);
    },
    [getStateSelected]
  );

  const isButtonSaveValid = useMemo(
    () => !!selectedIndex.length,
    [selectedIndex.length]
  );

  return {
    isButtonSaveValid,
    actionItemIndex,
    saveAddedIndex,
    getStateSelected,
  };
}
