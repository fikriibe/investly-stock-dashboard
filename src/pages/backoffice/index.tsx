import { MyLayoutUser } from "@components/template";
import BackOffice from "@features/backoffice";

const Page = () => {
  return (
    <MyLayoutUser
      title="Back Office"
      desc="Tempat mengatur file portfolio anda"
    >
      <BackOffice />
    </MyLayoutUser>
  );
};

export default Page;
