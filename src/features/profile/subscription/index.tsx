import { MyBadge, MyButton, MyIcon, MyText } from "@components/atoms";
import { MyTabs } from "@components/molecules";

const Subscription = () => {
  const status = true;
  return (
    <div className="mx-6 my-4">
      <MyText variant="heading-xl" textClass="mb-4">
        My Account
      </MyText>
      <MyTabs
        data={[
          {
            title: "My Subscription",
            children: status ? (
              <div className="w-full max-w-[430px]">
                <MyText variant="heading-lg">Current Plan</MyText>
                <div className="flex items-center justify-between gap-6 p-6 rounded-md bg-neutral-700 border border-primary-700 shadow-sm shadow-primary-600 mt-4 mb-6">
                  <div>
                    <MyText variant="heading-lg">Executive</MyText>
                    <MyText variant="paragraph-sm" color="text-neutral-400">
                      Perfect for professional investment analysist or business
                    </MyText>
                  </div>
                  <div className="min-w-[125px]">
                    <MyText variant="heading-lg" color="text-primary-400">
                      Rp 250.000
                    </MyText>
                    <MyText variant="paragraph-sm" color="text-neutral-500">
                      /year
                    </MyText>
                  </div>
                </div>
                <ul className="flex flex-col gap-4">
                  <li className="flex justify-between items-center">
                    <MyText variant="paragraph-md">Plan terpilih</MyText>
                    <MyText variant="heading-sm">Executive</MyText>
                  </li>
                  <li className="flex justify-between items-center">
                    <MyText variant="paragraph-md">Skema pembayaran</MyText>
                    <MyText variant="heading-sm">Bulanan</MyText>
                  </li>
                  <li className="flex justify-between items-center">
                    <MyText variant="paragraph-md">Harga</MyText>
                    <div className="flex items-center gap-2">
                      <MyBadge variant="tertiary">Paid</MyBadge>
                      <MyText variant="heading-sm">Executive</MyText>
                    </div>
                  </li>
                </ul>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-3 py-11 w-full max-w-[604px] border border-neutral-700 rounded-md mt-4">
                <MyIcon name="wind" width={32} height={32} fill="white" />
                <MyText
                  variant="paragraph-sm"
                  color="text-neutral-500"
                  textClass="text-center"
                >
                  Whoops, you don’t have any subsription yet!.
                  <br /> Thanks for your patience!
                </MyText>
                <MyButton size="small">See Our Plan</MyButton>
              </div>
            ),
          },
        ]}
      />
    </div>
  );
};

export default Subscription;
