import { MyLayoutUser } from "@components/template";
import DetailStock from "@features/detail-stock";
import { useRouter } from "next/router";

const Page = () => {
  const { query } = useRouter();
  const code = String(query?.code)?.toUpperCase() || "stock";
  return (
    <MyLayoutUser title={code} desc={`detail ${code}`}>
      <DetailStock />
    </MyLayoutUser>
  );
};

export default Page;
