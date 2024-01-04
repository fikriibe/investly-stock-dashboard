import { useCallback, useEffect, useRef } from "react";

export function useClickOutside(onClickOutSide?: () => void) {
  const componentRef = useRef<HTMLDivElement | null>(null);

  const handleClickOutside = useCallback(
    (event: MouseEvent) => {
      if (
        componentRef.current &&
        !componentRef.current.contains(event.target as Node)
      ) {
        onClickOutSide?.();
      }
    },
    [onClickOutSide]
  );

  useEffect(() => {
    document.addEventListener("click", handleClickOutside);
    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, [handleClickOutside]);
  return {
    componentRef,
  };
}
