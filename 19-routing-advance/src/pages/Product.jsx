import React from "react";
import { Link, Outlet } from "react-router-dom";

const Product = () => {
  return (
    <div>
      <div className="flex justify-center py-4 gap-10 text-4xl font-bold">
        <Link to="/product/women">Women</Link>
        <Link to="/product/men">Men</Link>
      </div>
      <Outlet />
    </div>
  );
};

export default Product;
