import { useEffect, useRef } from "react";

export default function usePrev<T>(
  val: T,
  selector?: (newVal: T) => boolean
): T {
  const prevVal = useRef(val);

  useEffect(() => {
    if (selector?.(val) ?? true) {
      prevVal.current = val;
    }
  }, [selector, val]);

  return prevVal.current;
}
