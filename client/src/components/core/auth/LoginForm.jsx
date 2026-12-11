import { useState } from "react";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { FiArrowRight, FiLock, FiMail } from "react-icons/fi";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../../../services/operations/authAPI";

function LoginForm() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  const { email, password } = formData;

  const handleOnChange = (e) => {
    setFormData((prevData) => ({
      ...prevData,
      [e.target.name]: e.target.value,
    }));
  };

  const handleOnSubmit = (e) => {
    e.preventDefault();
    dispatch(login(email, password, navigate));
  };

  return (
    <form
      onSubmit={handleOnSubmit}
      className="mt-6 flex w-full flex-col gap-y-5"
    >
      {/* Email Field */}
      <label className="w-full">
        <p className="mb-1.5 text-[0.875rem] font-medium leading-[1.375rem] text-richblack-25">
          Email Address <sup className="text-pink-200">*</sup>
        </p>
        <div className="relative">
          <FiMail className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-base text-richblack-400" />
          <input
            required
            type="text"
            name="email"
            value={email}
            onChange={handleOnChange}
            placeholder="Enter email address"
            className="w-full rounded-lg border border-white/10 bg-richblack-900/70 py-3 pl-10 pr-3.5 text-sm text-richblack-5 placeholder:text-richblack-400 outline-none transition-all duration-150 focus:border-yellow-50/70 focus:ring-2 focus:ring-yellow-50/20"
          />
        </div>
      </label>

      {/* Password Field */}
      <label className="relative w-full">
        <div className="mb-1.5 flex items-center justify-between">
          <p className="text-[0.875rem] font-medium leading-[1.375rem] text-richblack-25">
            Password <sup className="text-pink-200">*</sup>
          </p>
          <Link
            to="/forgot-password"
            className="text-xs font-medium text-blue-100 transition-colors hover:text-blue-50"
          >
            Forgot Password?
          </Link>
        </div>

        <div className="relative">
          <FiLock className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-base text-richblack-400" />
          <input
            required
            type={showPassword ? "text" : "password"}
            name="password"
            value={password}
            onChange={handleOnChange}
            placeholder="Enter Password"
            className="w-full rounded-lg border border-white/10 bg-richblack-900/70 py-3 pl-10 pr-12 text-sm text-richblack-5 placeholder:text-richblack-400 outline-none transition-all duration-150 focus:border-yellow-50/70 focus:ring-2 focus:ring-yellow-50/20"
          />
          <span
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute right-3.5 top-1/2 z-[10] -translate-y-1/2 cursor-pointer text-richblack-300 transition-colors hover:text-richblack-50"
          >
            {showPassword ? (
              <AiOutlineEyeInvisible fontSize={20} />
            ) : (
              <AiOutlineEye fontSize={20} />
            )}
          </span>
        </div>
      </label>

      {/* Submit Button */}
      <button
        type="submit"
        className="group mt-3 flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-yellow-50 px-4 py-3 text-sm font-semibold text-richblack-900 shadow-[inset_0_1px_0_rgba(255,255,255,0.6),0_10px_24px_-8px_rgba(255,214,10,0.45)] transition-all duration-150 hover:brightness-105 active:scale-[0.98]"
      >
        <span>Sign In</span>
        <FiArrowRight className="transition-transform duration-150 group-hover:translate-x-0.5" />
      </button>

      {/* Switch to Signup */}
      <p className="text-center text-xs text-richblack-300">
        Don&apos;t have an account?{" "}
        <Link
          to="/signup"
          className="font-semibold text-yellow-50 hover:underline"
        >
          Sign up
        </Link>
      </p>
    </form>
  );
}

export default LoginForm;
