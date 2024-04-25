import { MyButton, MyIcon, MySelect, MyText } from "@components/atoms";
import { modalThemes } from "@utils/contants";
import { Modal, FileInput, Label } from "flowbite-react";
import {
  forwardRef,
  useCallback,
  useImperativeHandle,
  useRef,
  useState,
} from "react";

export type UploadModalHandler = {
  show: () => void;
};

type Props = {
  onSubmit?: (label: string) => void;
};

const UploadModal = forwardRef<UploadModalHandler, Props>(function Component(
  { onSubmit },
  ref
) {
  const [show, setShow] = useState(false);
  const [isValid, setIsValid] = useState(false);
  const label = useRef("");

  const handleSubmit = useCallback(() => {
    onSubmit?.(label.current);
    label.current = "";
    setShow(false);
  }, [onSubmit]);

  useImperativeHandle(ref, () => ({ show: () => setShow(true) }));

  const options = [
    { value: "excel", label: "Excel" },
    { value: "csv", label: "CSV" },
  ];

  const optionsBank = [
    { value: "yahoo", label: "Yahoo" },
    { value: "isin", label: "ISIN" },
    { value: "custodian", label: "Custodian" },
    { value: "scbjk", label: "ID.SCBJK" },
    { value: "bloomberg", label: "BLOOMBERG" },
  ];

  return (
    <Modal
      show={show}
      theme={modalThemes}
      size="lg"
      position="top-center"
      className="pt-8"
      onClose={() => setShow(false)}
    >
      <Modal.Body theme={modalThemes.body} className="mx-4 flex flex-col">
        <MyText variant="heading-lg" containerStyle="mb-4">
          Upload File
        </MyText>
        <section className="flex flex-col mb-4">
          <MySelect
            label="Portfolio"
            options={options}
            type="form"
            containerStyle="mb-4"
          />
          <MySelect label="Bank" options={optionsBank} type="form" />
        </section>
        <FileInputWithLabel />
        <section className="flex justify-end gap-2 mt-4">
          <MyButton
            variant="secondary"
            color="error"
            onClick={() => setShow(false)}
          >
            Cancel
          </MyButton>
          <MyButton
            variant="primary"
            color="primary"
            disabled={!isValid}
            onClick={handleSubmit}
          >
            Upload
          </MyButton>
        </section>
      </Modal.Body>
    </Modal>
  );
});

//#region

const FileInputWithLabel = ({ label, ...props }: any) => {
  return (
    <>
      <MyText variant="label-xs" containerStyle="mb-2">
        Add File
      </MyText>
      <Label
        htmlFor="dropzone-file"
        className="flex h-[60px] w-full cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-neutral-600 bg-neutral-700 hover:bg-surface"
      >
        <section className="flex flex-col items-center justify-center">
          <div className="flex flex-row items-center gap-2 mb-1">
            <MyIcon name="arrow-up-line" size={12} />
            <MyText variant="paragraph-xs">Drag and drop file here or</MyText>
          </div>
          <MyText variant="button-xs" color="text-primary-300">
            Browse File
          </MyText>
        </section>
        <FileInput id="dropzone-file" className="hidden" />
      </Label>
    </>
  );
};

//#endregion

export default UploadModal;
