import { MyFooter } from "@components/organisms";
import { MyLayout } from "@components/template";
import Register from "@features/register";

const Page = () => {
  return (
    <MyLayout title="Register" desc="register stock dash">
      <div className="min-h-[100dvh] flex flex-col [&>:first-child]:flex-1">
        <Register />
        <MyFooter />
      </div>
    </MyLayout>
  );
};

export default Page;
