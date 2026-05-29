import React from "react";
import products from "../data/products";
import { useParams } from "react-router-dom";

const ProductPage = () => {
  const { id } = useParams();

  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return <h2 className="text-center mt-10">Product not found</h2>;
  }

  return (
    <div className="p-8 grid md:grid-cols-2 gap-10">
      {/* Image */}
      <img
        src={product.image}
        className="w-full h-96 object-contain rounded-lg"
      />

      {/* Details */}
      <div>
        <h2 className="text-3xl font-semibold">{product.name}</h2>
        <p className="text-xl text-gray-600 mt-2">₹{product.price}</p>

        <p className="mt-6 text-gray-500">
          This is a premium quality jewellery piece crafted with perfection.
        </p>

        <button className="mt-6 px-6 py-3 bg-black text-white">
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductPage;
