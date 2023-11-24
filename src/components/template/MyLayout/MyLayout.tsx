import { BASE_URL } from "@infra/config";
import Head from "next/head";
import { ReactNode, memo } from "react";

interface Props {
  children: ReactNode;
  title: string;
  desc: string;
  OgImage?: string;
  type?: "website" | "article" | "profile";
}

const MyLayout = ({
  children,
  desc,
  title,
  OgImage,
  type = "website",
}: Props) => {
  return (
    <div>
      <Head>
        <title>{title}</title>
        <meta
          name="description"
          content={desc}
        />
        <meta property="og:title" key="title" content={title} />
        <meta property="og:description" key="description" content={desc} />
        <meta property="og:type" content={type} />
        {!!OgImage && (
          <>
            <meta property="og:image" content={OgImage} />
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:image" content={OgImage} />
            <meta name="twitter:description" content={desc} />
          </>
        )}
        <meta property="og:url" content={BASE_URL} />
        {/* TODO:NEED SITE NAME */}
        <meta property="og:site_name" content="Stock Dashboard" />
        {/* ======= */}
      </Head>
      {children}
    </div>
  );
};

export default memo(MyLayout);
