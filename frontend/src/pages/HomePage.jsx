import React from "react";
import NavBar from "../components/NavBar";
import homePgImg from "../assets/homePgImg.png";
import products from "../data/products";
import ProductCard from "../components/ProductCard";
import Footer from "../components/Footer";

const HomePage = () => {
  return (
    <div className="bg-white min-h-screen">
      {/* Navbar */}
      <NavBar />

      {/* Hero Section */}
      <div
        className="px-4 h-[80vh] bg-cover bg-center flex items-center justify-center relative"
        style={{ backgroundImage: `url(${homePgImg})` }}
      >
        {/* Overlay (important for readability) */}
        <div className="absolute inset-0 bg-white/30"></div>

        {/* Content */}
        <div className="text-center relative z-10">
          <h2 className="text-5xl md:text-6xl font-light leading-tight">
            Timeless Elegance
          </h2>

          <p className="mt-4 text-gray-900 text-lg">
            Crafted to shine for every moment
          </p>

          <button className="mt-8 px-8 py-3 border border-black hover:bg-black hover:text-white transition">
            Explore Collection
          </button>
        </div>
      </div>

      {/* Product Section */}
      <div className="mt-20 px-8">
        <h3 className="text-2xl mb-6">Featured Pieces</h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
          {/*First make static cards*/}

          {/*Switch to dynamic cards*/}
          {/* {products.map((product, index) => (
            <div key={product.id} className="group cursor-pointer">
              <img
                src={product.image}
                className="w-full h-80 object-cover rounded-lg"
              />
              <h4 className="mt-3 text-lg">{product.name}</h4>
              <p className="text-gray-500">{product.price}</p>
            </div>
          ))} */}

          {/*Then optimise it more for clean and scalable code*/}
          {products.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default HomePage;
