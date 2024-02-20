import { MyLayoutUser } from "@components/template";
import DetailStock from "@features/detail-stock";
import { GetServerSidePropsContext } from "next";
import { FC } from "react";

type Props = {
  code: string;
};

export function getServerSideProps(context: GetServerSidePropsContext): {
  props: Props;
} {
  const code = String(context.query.code)?.toUpperCase() ?? "STOCK";
  return { props: { code } };
}

const Page: FC<Props> = ({ code }) => {
  return (
    <MyLayoutUser title={code} desc={`detail ${code}`}>
      <DetailStock />
    </MyLayoutUser>
  );
};

export default Page;
