import { MyButton, MyText } from "@components/atoms";
import { Modal } from "flowbite-react";
import { forwardRef, useCallback, useImperativeHandle, useState } from "react";
import { themes } from "../metrics-modal/config";

export type DeleteModalHandler = {
  show: () => void;
};

type Props = {
  onDelete: (label: string) => void;
};

const DeleteModal = forwardRef<DeleteModalHandler, Props>(function Component(
  { onDelete },
  ref
) {
  const [show, setShow] = useState(false);
  const [label, setLabel] = useState<string>("");

  const handleDelete = useCallback(() => {
    onDelete(label);
    setLabel("");
    setShow(false);
  }, [label, onDelete]);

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
      <Modal.Body
        theme={themes.body}
        className="mx-4 flex flex-col items-center justify-center gap-4"
      >
        <MyText variant="heading-lg">Delete View</MyText>
        <MyText variant="paragraph-md">
          Do you want to delete “Health Analyst” view? This cannot be undo.
        </MyText>
        <section className="flex justify-end gap-2">
          <MyButton variant="secondary" color="error" onClick={handleClose}>
            Cancel
          </MyButton>
          <MyButton variant="primary" color="primary" onClick={handleDelete}>
            Delete View
          </MyButton>
        </section>
      </Modal.Body>
    </Modal>
  );
});

export default DeleteModal;
