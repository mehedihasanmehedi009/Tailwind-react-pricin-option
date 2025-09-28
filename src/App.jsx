import { Suspense } from "react";
import "./App.css";
import Navber from "./component/Navber/Navber";
import PriceingCard from "./component/PricingCard/PriceingCard";
const FetchName = fetch("PricingData.json").then((res) => res.json());
function App() {
  return (
    <>
      <Navber></Navber>

      <Suspense
        fallback={<span className="loading loading-infinity loading-xl"></span>}
      >
        <PriceingCard FetchName={FetchName}></PriceingCard>
      </Suspense>
    </>
  );
}

export default App;
