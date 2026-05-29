import React from "react";
import { Link, useNavigate } from "react-router-dom";
import promoImg from "../assets/promotionImg.png";
import { useForm } from "react-hook-form";
import axiosInstance from "../utils/axios";
import { toast } from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { setUser } from "../redux/userSlice";

const SignUpPage = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const user = useSelector((state) => state.user.user);

  const handleSignup = async (data) => {
    try {
      const res = await axiosInstance.post("/auth/signup", data);
      // console.log(res.data.user);
      dispatch(setUser(res.data.user));
      toast.success("Account created");
      navigate("/");
    } catch (err) {
      // console.log(err.response.data.message);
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

        {/* Form */}
        <div className="p-10 flex flex-col justify-center">
          <h2 className="text-3xl font-semibold mb-2">Get Started</h2>
          <p className="text-gray-500 mb-6">Create your account</p>

          <form onSubmit={handleSubmit(handleSignup)} className="space-y-4">
            <input
              type="text"
              {...register("name", {
                required: { value: true, message: "All fields are compulsory" },
                minLength: { value: 3, message: "Min length is 3." },
              })}
              placeholder="Full Name"
              className="w-full border px-4 py-3 rounded-lg outline-none"
            />
            {errors.name && (
              <p className="text-red-600 px-3">{errors.name.message}</p>
            )}

            <input
              type="email"
              {...register("email", {
                required: { value: true, message: "All fields are compulsory" },
              })}
              placeholder="Email"
              className="w-full border px-4 py-3 rounded-lg outline-none"
            />
            {errors.email && (
              <p className="text-red-600 px-3">{errors.email.message}</p>
            )}

            <input
              type="password"
              {...register("password", {
                required: { value: true, message: "All fields are compulsory" },
                minLength: { value: 6, message: "Password is too small" },
              })}
              placeholder="Password"
              className="w-full border px-4 py-3 rounded-lg outline-none"
            />
            {errors.password && (
              <p className="text-red-600 px-3">{errors.password.message}</p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition"
            >
              Create Account →
            </button>
          </form>

          <p className="text-gray-500 mt-6 text-sm">
            Already have an account?{" "}
            <Link to="/login" className="text-black font-medium">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignUpPage;
