import { MyButton, MyIcon } from "@components/atoms";
import { MyEmptyList } from "@components/molecules";
import { withPremiumContent } from "@components/template/premium-content";
import { stockService } from "@infra/services";
import { getTwColor } from "@utils/color";
import React, { FC, useCallback, useEffect, useState } from "react";
import { toast } from "react-toastify";

type Props = {
  code: string;
  show: boolean;
};

const AiSumarizeContent = ({ code, show }: Props) => {
  const { data, isLoading, isError, error, refetch } =
    stockService.financialSummary.query({ code }, { enabled: !!code && show });

  const copyAISumarize = useCallback(() => {
    navigator.clipboard
      .writeText(data?.data.summary ?? "")
      .then(() => toast.success("Copied to clipboard"))
      .catch(() => toast.error("Copy failed. Please try again."));
  }, [data?.data.summary]);

  if (isLoading) {
    return (
      <div className="animate-pulse">
        <div className="h-4 w-[70%] mb-4 bg-neutral-500 rounded-sm" />
        <div className="h-4 w-full mb-2 bg-neutral-500 rounded-sm" />
        <div className="h-4 w-full mb-2 bg-neutral-500 rounded-sm" />
        <div className="h-4 w-full mb-2 bg-neutral-500 rounded-sm" />
        <div className="h-4 w-[80%] mb-2 bg-neutral-500 rounded-sm" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="py-10">
        <MyEmptyList
          description={error.response?.data.messages + ""}
          onRefresh={refetch}
        />
      </div>
    );
  }

  return (
    <>
      {data && <ChildTextTyping text={data.data.summary} />}
      <div className="flex justify-end">
        <MyButton variant="link" size="small" onClick={copyAISumarize}>
          <MyIcon
            name="copy"
            width={12}
            height={12}
            fill={getTwColor("primary-300")}
          />
          Copy to Clipboard
        </MyButton>
      </div>
    </>
  );
};

const ChildTextTyping: FC<{ text: string }> = ({ text }) => {
  const [displayText, setDisplayText] = useState("");

  useEffect(() => {
    let currentIndex = 0;

    const intervalId = setInterval(() => {
      setDisplayText((prevText) => {
        if (currentIndex === text.length) {
          clearInterval(intervalId);
          return prevText;
        }
        return prevText + text[currentIndex++];
      });
    }, 10);

    return () => clearInterval(intervalId);
  }, [text]);

  return (
    <pre
      className="font-inter text-white font-normal leading-5 text-sm"
      style={{ textWrap: "pretty" }}
    >
      {displayText}
    </pre>
  );
};

export default withPremiumContent(AiSumarizeContent);
