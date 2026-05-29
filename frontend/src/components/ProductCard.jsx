import React from "react";
import { NavLink } from "react-router-dom";

const ProductCard = ({product}) => {
  return (
    <NavLink to={`/product/${product.id}`}>
      <div className="group cursor-pointer">
        <img
          src={product.image}
          className="w-full h-80 object-cover rounded-lg"
        />
        <h4 className="mt-3 text-lg">{product.name}</h4>
        <p className="text-gray-500">{product.price}</p>
      </div>
    </NavLink>
  );
};

export default ProductCard;
