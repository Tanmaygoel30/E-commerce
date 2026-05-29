import React from "react";
import { Link, useNavigate } from "react-router-dom";
import promoImg from "../assets/promotionImg.png";
import { useForm } from "react-hook-form";
import axiosInstance from "../utils/axios";
import { toast } from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { setUser } from "../redux/userSlice";

const LoginPage = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const user = useSelector((state) => state.user.user);

  const handleLogin = async (data) => {
    try {
      const res = await axiosInstance.post("/auth/login", data);
      dispatch(setUser(res.data.user));
      toast.success("Login Successful");
      navigate("/");
    } catch (err) {
      toast.error(err.response?.data?.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-r from-[#f3e7e9] to-[#e3eeff] p-6">
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-lg grid md:grid-cols-2 overflow-hidden">
        {/* Left Image */}
        <div className="hidden md:block">
          <img src={promoImg} className="h-full w-full object-contain" />
        </div>

        {/* Right Form */}
        <div className="p-10 flex flex-col justify-center">
          <h2 className="text-3xl font-semibold mb-2">Welcome Back</h2>
          <p className="text-gray-500 mb-6">Login to continue your journey</p>

          <form onSubmit={handleSubmit(handleLogin)} className="space-y-4">
            {/* Email */}
            <div className="border rounded-lg px-4 py-3 flex items-center">
              <span className="mr-3 text-gray-400">📧</span>
              <input
                type="email"
                {...register("email", {
                  required: {
                    value: true,
                    message: "All fields are compulsory",
                  },
                })}
                placeholder="Email"
                className="w-full outline-none"
              />
            </div>
            {errors.email && (
              <p className="text-red-600 px-3">{errors.email.message}</p>
            )}

            {/* Password */}
            <div className="border rounded-lg px-4 py-3 flex items-center">
              <span className="mr-3 text-gray-400">🔒</span>
              <input
                type="password"
                {...register("password", {
                  required: {
                    value: true,
                    message: "All fields are compulsory",
                  },
                })}
                placeholder="Password"
                className="w-full outline-none"
              />
            </div>
            {errors.password && (
              <p className="text-red-600 px-3">{errors.password.message}</p>
            )}

            {/* Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition"
            >
              Login →
            </button>
          </form>

          {/* Signup Link */}
          <p className="text-gray-500 mt-6 text-sm">
            Don’t have an account?{" "}
            <Link to="/signup" className="text-black font-medium">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
