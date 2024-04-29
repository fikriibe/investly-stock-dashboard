import { MyButton, MyText, MyTextInput } from "@components/atoms";
import { Modal } from "flowbite-react";
import {
  ChangeEventHandler,
  forwardRef,
  useCallback,
  useImperativeHandle,
  useState,
} from "react";
import { themes } from "../metrics-modal/config";

export type CompareAddViewModalHandler = {
  show: () => void;
};

type Props = {
  onAddView: (label: string) => void;
};

const CompareAddViewModal = forwardRef<CompareAddViewModalHandler, Props>(
  function Component({ onAddView }, ref) {
    const [show, setShow] = useState(false);
    const [label, setLabel] = useState<string>("");

    const onChangeLabel = useCallback<ChangeEventHandler<HTMLInputElement>>(
      (e) => {
        setLabel(e.target.value);
      },
      []
    );

    const addView = useCallback(() => {
      onAddView(label);
      setLabel("");
      setShow(false);
    }, [label, onAddView]);

    const handleClose = useCallback(() => {
      setLabel("");
      setShow(false);
    }, []);

    useImperativeHandle(ref, () => ({ show: () => setShow(true) }));

    return (
      <Modal
        show={show}
        theme={themes}
        size="lg"
        position="top-center"
        className="pt-8"
        onClose={() => setShow(false)}
      >
        <Modal.Body theme={themes.body} className="mx-4 flex flex-col gap-4">
          <MyText variant="heading-lg">Add View</MyText>
          {show && (
            <MyTextInput
              label="View Label"
              helperText="Create a unique name for your custom view. Names should be under 20 characters and memorable to distinguish between different custom analyses."
              placeholder="E.g. Health"
              maxLength={20}
              name="view-name"
              onChange={onChangeLabel}
            />
          )}

          <div className="flex justify-end gap-2">
            <MyButton variant="secondary" color="error" onClick={handleClose}>
              Cancel
            </MyButton>
            <MyButton
              variant="primary"
              color="primary"
              disabled={label.length === 0}
              onClick={addView}
            >
              Create
            </MyButton>
          </div>
        </Modal.Body>
      </Modal>
    );
  }
);

export default CompareAddViewModal;
