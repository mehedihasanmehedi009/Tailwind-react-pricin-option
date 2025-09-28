import React from "react";
import Features from "../features/features";
const Card = ({ Prices }) => {
  const { plan, features, description, Price } = Prices;

  return (
    <>
      <div className="border-1   bg-red-400  rounded-md p-4">
        <div className="">
          <h1 className="text-5xl">{plan}</h1>
          <h1 className="text-3xl">{Price}</h1>
        </div>
        <div className="bg-emerald-200 p-4 rounded-2xl">
          <p>{description}</p>
          {features.map((feature, index) => (
            <Features key={index} feature={feature}></Features>
          ))}
        </div>
      </div>
    </>
  );
};

export default Card;
