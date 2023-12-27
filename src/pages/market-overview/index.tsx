import { MyLayoutUser } from "@components/template";
import MarketOverview from "@features/market-overview";

const Page = () => (
  <MyLayoutUser title="Market Overview" desc="Market Overvioew">
    <MarketOverview />
  </MyLayoutUser>
);

export default Page;
