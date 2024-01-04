import { useCallback, useEffect, useMemo, useState } from "react";

const dummyFetch = () => {
  return [
    {
      id: "BBCAA",
      code: "BBCA",
      name: "Bank Central Asia",
      logo_url:
        "https://images.unsplash.com/photo-1647527936177-91a0ffa7f535?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      id: "BBCAB",
      code: "BMRI",
      name: "PT Bank Mandiri (Persero) Tbk",
      logo_url:
        "https://images.unsplash.com/photo-1647527936177-91a0ffa7f535?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
  ];
};

export default function useEditCompetitors() {
  const [keyword, setKeyword] = useState<string>();
  const [selectedCompetitors, setSelectedCompetitors] = useState<string[]>([]);

  const onSuccess = () => {
    setKeyword("");
    setSelectedCompetitors([]);
  };

  const getStateSelected = useCallback(
    (code: string) => {
      return selectedCompetitors.includes(code);
    },
    [selectedCompetitors]
  );

  const addTempCompetitors = useCallback(
    (code: string) => {
      if (getStateSelected(code)) {
        setSelectedCompetitors((prev) => prev.filter((item) => item !== code));
        return;
      }
      setSelectedCompetitors((prev) => [code, ...prev]);
    },
    [getStateSelected]
  );

  const data = dummyFetch();

  const isButtonSaveValid = useMemo(
    () => !!selectedCompetitors.length && selectedCompetitors.length <= 4,
    [selectedCompetitors.length]
  );

  useEffect(() => {
    if (keyword) {
      console.log("INSERT FUNCTION SEARCH HERE");
    }
  }, [keyword]);

  return {
    data,
    isButtonSaveValid,
    selectedCompetitors,
    setSelectedCompetitors,
    getStateSelected,
    addTempCompetitors,
    setKeyword,
  };
}
