import { Menu, X } from "lucide-react";
import React, { useState } from "react";

const products = [
  {
    id: 1,
    name: "Laptop",
    price: 85000,
    brand: "Dell",
  },
  {
    id: 2,
    name: "Smartphone",
    price: 35000,
    brand: "Samsung",
  },
  {
    id: 3,
    name: "Headphone",
    price: 3000,
    brand: "Sony",
  },
];

const Navber = () => {
  const [click, setclick] = useState(false);
  const links = products.map((menu) => (
    <li className="mr-4 p-2">
      <a href={menu.path}>{menu.name}</a>
    </li>
  ));
  return (
    <>
      <div className="border-b-2 border-gray-300">
        <nav className="flex justify-between items-center  mt-5 mb-5  mx-10 md:mx-25   ">
          <span className="flex " onClick={() => setclick(!click)}>
            {click ? (
              <X className=" md:hidden"></X>
            ) : (
              <Menu className=" md:hidden"></Menu>
            )}
            <ul
              className={`md:hidden duration-1000 ${
                click ? "top-10" : "-top-40"
              }  text-gray-900 absolute bg-base-300 rounded-2xl cursor-pointer`}
            >
              {links}
            </ul>
            <h3 className="ml-4 text-3xl font-bold">My Project</h3>
          </span>
          <ul className="md:flex hidden font-bold ">{links}</ul>
          <button className="btn font-bold text-2xl hover:bg-blue-500 p-7 ">
            Sing in
          </button>
        </nav>
      </div>
    </>
  );
};

export default Navber;
