import React, { use } from "react";
import Card from "../Card/Card";
const PriceingCard = ({ FetchName }) => {
  const Fetch = use(FetchName);
  console.log(Fetch);
  return (
    <>
      <h2 className="text-5xl text-center mt-5 font-bold">
        Get Our Membership
      </h2>
      <div className="grid gap-4 grid-cols-1 md:grid-cols-3 md:p-0 p-4 mt-8">
        {Fetch.map((Prices) => (
          <Card key={Prices.id} Prices={Prices}></Card>
        ))}
      </div>
    </>
  );
};

export default PriceingCard;
