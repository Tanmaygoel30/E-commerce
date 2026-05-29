import React from "react";
import Footer from "../components/Footer";

const CartPage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* MAIN */}
      <div className="flex flex-col lg:flex-row gap-10 px-3 sm:px-6 md:px-12 py-10">
        {/* LEFT SECTION - PRODUCTS */}
        <div className="flex-1 space-y-8">
          {/* Cart Item */}
          <div className="flex gap-3 sm:gap-6 border-b pb-6">
            {/* Image */}
            <img
              src="https://images.unsplash.com/photo-1611591437281-460bfbe1220a"
              className="w-20 h-20 sm:w-32 sm:h-32 object-cover rounded-lg"
            />

            {/* Details */}
            <div className="flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-medium">Gold Ring</h3>
                <p className="text-gray-500 mt-1">₹5,000</p>
              </div>

              {/* Actions */}
              <div className="grid grid-cols-2 sm:grid-cols-3 items-center gap-3 sm:gap-6 mt-4">
                {/* Quantity */}
                <div className="flex justify-between items-center border rounded-md overflow-hidden">
                  <button className="px-2 py-1 hover:bg-gray-100">-</button>
                  <span className="p-1">1</span>
                  <button className="px-2 py-1 hover:bg-gray-100">+</button>
                </div>

                <button className="text-red-500 text-sm hover:underline p-1">
                  Remove
                </button>

                <button className="text-sm hover:bg-pink-100 py-1.5 border rounded-lg">
                  Save for later
                </button>
              </div>
            </div>
          </div>
          <div className="flex gap-3 sm:gap-6 border-b pb-6">
            {/* Image */}
            <img
              src="https://images.unsplash.com/photo-1611591437281-460bfbe1220a"
              className="w-20 h-20 sm:w-32 sm:h-32 object-cover rounded-lg"
            />

            {/* Details */}
            <div className="flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-medium">Gold Ring</h3>
                <p className="text-gray-500 mt-1">₹5,000</p>
              </div>

              {/* Actions */}
              <div className="grid grid-cols-2 sm:grid-cols-3 items-center gap-3 sm:gap-6 mt-4">
                {/* Quantity */}
                <div className="flex justify-between items-center border rounded-md overflow-hidden">
                  <button className="px-2 py-1 hover:bg-gray-100">-</button>
                  <span className="p-1">1</span>
                  <button className="px-2 py-1 hover:bg-gray-100">+</button>
                </div>

                <button className="text-red-500 text-sm hover:underline p-1">
                  Remove
                </button>

                <button className="text-sm hover:bg-pink-100 py-1.5 border rounded-lg">
                  Save for later
                </button>
              </div>
            </div>
          </div>
          <div className="flex gap-3 sm:gap-6 border-b pb-6">
            {/* Image */}
            <img
              src="https://images.unsplash.com/photo-1611591437281-460bfbe1220a"
              className="w-20 h-20 sm:w-32 sm:h-32 object-cover rounded-lg"
            />

            {/* Details */}
            <div className="flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-medium">Gold Ring</h3>
                <p className="text-gray-500 mt-1">₹5,000</p>
              </div>

              {/* Actions */}
              <div className="grid grid-cols-2 sm:grid-cols-3 items-center gap-3 sm:gap-6 mt-4">
                {/* Quantity */}
                <div className="flex justify-between items-center border rounded-md overflow-hidden">
                  <button className="px-2 py-1 hover:bg-gray-100">-</button>
                  <span className="p-1">1</span>
                  <button className="px-2 py-1 hover:bg-gray-100">+</button>
                </div>

                <button className="text-red-500 text-sm hover:underline p-1">
                  Remove
                </button>

                <button className="text-sm hover:bg-pink-100 py-1.5 border rounded-lg">
                  Save for later
                </button>
              </div>
            </div>
          </div>
          <div className="flex gap-3 sm:gap-6 border-b pb-6">
            {/* Image */}
            <img
              src="https://images.unsplash.com/photo-1611591437281-460bfbe1220a"
              className="w-20 h-20 sm:w-32 sm:h-32 object-cover rounded-lg"
            />

            {/* Details */}
            <div className="flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-medium">Gold Ring</h3>
                <p className="text-gray-500 mt-1">₹5,000</p>
              </div>

              {/* Actions */}
              <div className="grid grid-cols-2 sm:grid-cols-3 items-center gap-3 sm:gap-6 mt-4">
                {/* Quantity */}
                <div className="flex justify-between items-center border rounded-md overflow-hidden">
                  <button className="px-2 py-1 hover:bg-gray-100">-</button>
                  <span className="p-1">1</span>
                  <button className="px-2 py-1 hover:bg-gray-100">+</button>
                </div>

                <button className="text-red-500 text-sm hover:underline p-1">
                  Remove
                </button>

                <button className="text-sm hover:bg-pink-100 py-1.5 border rounded-lg">
                  Save for later
                </button>
              </div>
            </div>
          </div>

          {/* Duplicate above block for multiple items */}
        </div>

        {/* RIGHT SECTION - PRICE BOX */}
        <div className="w-full lg:w-87.5">
          <div className="border rounded-xl p-6 sticky top-20">
            <h2 className="text-xl font-medium mb-6">Price Details</h2>

            <div className="space-y-4 text-gray-600 text-sm">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹5,000</span>
              </div>

              <div className="flex justify-between">
                <span>GST (18%)</span>
                <span>₹900</span>
              </div>

              <div className="flex justify-between">
                <span>Discount</span>
                <span className="text-green-600">-₹0</span>
              </div>
            </div>

            <hr className="my-5" />

            <div className="flex justify-between text-lg font-semibold">
              <span>Total</span>
              <span>₹5,900</span>
            </div>

            <button className="w-full mt-6 bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition">
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <Footer />
    </div>
  );
};

export default CartPage;
