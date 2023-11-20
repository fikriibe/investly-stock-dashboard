import { useCallback, useState } from "react";

export default function useToogle(initialValue = false) {
  const [state, setState] = useState(initialValue);
  const onChange = useCallback(() => setState((prev) => !prev), []);

  return [state, onChange] as [boolean, () => void];
}
