import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const NavBar = () => {
  const user = useSelector((state) => state.user.user);
  return (
    <div>
      <div className="flex justify-between items-center px-2 sm:px-8 py-4 border-b">
        <h1 className="text-2xl font-semibold tracking-widest">AURORA</h1>

        <div className="space-x-8 text-gray-600 hidden md:block">
          <a href="#">Shop</a>
          <a href="#">Collections</a>
          <a href="#">About</a>
        </div>

        <div className="flex gap-2 sm:gap-8 items-center">
          <Link to="/cart">Cart</Link>
          {user ? (
            <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center font-semibold">
              {user.name?.charAt(0).toUpperCase()}
            </div>
          ) : (
            <Link to="/login">Login</Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default NavBar;
