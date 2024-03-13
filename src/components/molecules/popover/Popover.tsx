import {
  FC,
  ReactNode,
  forwardRef,
  useImperativeHandle,
  useState,
} from "react";
import { useClickOutside } from "src/hooks/useClickOutside";

interface Props {
  children: ReactNode;
  content: ReactNode;
}

export interface Handler {
  toggle: () => void;
}

const Popover = forwardRef<Handler, Props>(function Component(
  { children, content },
  ref
) {
  const [open, setOpen] = useState(false);
  const { componentRef } = useClickOutside(() => setOpen(false));

  useImperativeHandle(
    ref,
    () => ({ toggle: () => setOpen((prev) => !prev) }),
    []
  );

  return (
    <div ref={componentRef} className="relative">
      <div className="popover-trigger">{children}</div>
      {open && <div className="absolute top[100%] right-0 z-50">{content}</div>}
    </div>
  );
});

export default Popover;
