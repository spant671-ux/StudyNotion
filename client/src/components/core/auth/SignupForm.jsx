import { useState } from "react";
import { toast } from "react-hot-toast";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { FiArrowRight, FiLock, FiMail, FiUser } from "react-icons/fi";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

import { sendOtp } from "../../../services/operations/authAPI";
import { setSignupData } from "../../../slices/authSlice";
import { ACCOUNT_TYPE } from "../../../utils/constants";
import Tab from "../../common/Tab";

function SignupForm() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [accountType, setAccountType] = useState(ACCOUNT_TYPE.STUDENT);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const { firstName, lastName, email, password, confirmPassword } = formData;

  const handleOnChange = (e) => {
    setFormData((prevData) => ({
      ...prevData,
      [e.target.name]: e.target.value,
    }));
  };

  const handleOnSubmit = (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      toast.error("Passwords Do Not Match");
      return;
    }

    const signupData = {
      ...formData,
      accountType,
    };

    dispatch(setSignupData(signupData));
    dispatch(sendOtp(formData.email, navigate));

    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
    });
    setAccountType(ACCOUNT_TYPE.STUDENT);
  };

  const tabData = [
    {
      id: 1,
      tabName: "Student",
      type: ACCOUNT_TYPE.STUDENT,
    },
    {
      id: 2,
      tabName: "Instructor",
      type: ACCOUNT_TYPE.INSTRUCTOR,
    },
  ];

  return (
    <div>
      {/* Account Type Tabs */}
      <Tab tabData={tabData} field={accountType} setField={setAccountType} />

      {/* Signup Form */}
      <form onSubmit={handleOnSubmit} className="flex w-full flex-col gap-y-4">
        {/* First & Last Name */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label>
            <p className="mb-1.5 text-[0.875rem] font-medium leading-[1.375rem] text-richblack-25">
              First Name <sup className="text-pink-200">*</sup>
            </p>
            <div className="relative">
              <FiUser className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-base text-richblack-400" />
              <input
                required
                type="text"
                name="firstName"
                value={firstName}
                onChange={handleOnChange}
                placeholder="First name"
                className="w-full rounded-lg border border-white/10 bg-richblack-900/70 py-3 pl-10 pr-3.5 text-sm text-richblack-5 placeholder:text-richblack-400 outline-none transition-all duration-150 focus:border-yellow-50/70 focus:ring-2 focus:ring-yellow-50/20"
              />
            </div>
          </label>

          <label>
            <p className="mb-1.5 text-[0.875rem] font-medium leading-[1.375rem] text-richblack-25">
              Last Name <sup className="text-pink-200">*</sup>
            </p>
            <div className="relative">
              <FiUser className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-base text-richblack-400" />
              <input
                required
                type="text"
                name="lastName"
                value={lastName}
                onChange={handleOnChange}
                placeholder="Last name"
                className="w-full rounded-lg border border-white/10 bg-richblack-900/70 py-3 pl-10 pr-3.5 text-sm text-richblack-5 placeholder:text-richblack-400 outline-none transition-all duration-150 focus:border-yellow-50/70 focus:ring-2 focus:ring-yellow-50/20"
              />
            </div>
          </label>
        </div>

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

        {/* Password & Confirm Password */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="relative">
            <p className="mb-1.5 text-[0.875rem] font-medium leading-[1.375rem] text-richblack-25">
              Create Password <sup className="text-pink-200">*</sup>
            </p>
            <div className="relative">
              <FiLock className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-base text-richblack-400" />
              <input
                required
                type={showPassword ? "text" : "password"}
                name="password"
                value={password}
                onChange={handleOnChange}
                placeholder="Password"
                className="w-full rounded-lg border border-white/10 bg-richblack-900/70 py-3 pl-10 pr-10 text-sm text-richblack-5 placeholder:text-richblack-400 outline-none transition-all duration-150 focus:border-yellow-50/70 focus:ring-2 focus:ring-yellow-50/20"
              />
              <span
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 top-1/2 z-[10] -translate-y-1/2 cursor-pointer text-richblack-300 transition-colors hover:text-richblack-50"
              >
                {showPassword ? (
                  <AiOutlineEyeInvisible fontSize={20} />
                ) : (
                  <AiOutlineEye fontSize={20} />
                )}
              </span>
            </div>
          </label>

          <label className="relative">
            <p className="mb-1.5 text-[0.875rem] font-medium leading-[1.375rem] text-richblack-25">
              Confirm Password <sup className="text-pink-200">*</sup>
            </p>
            <div className="relative">
              <FiLock className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-base text-richblack-400" />
              <input
                required
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                value={confirmPassword}
                onChange={handleOnChange}
                placeholder="Confirm"
                className="w-full rounded-lg border border-white/10 bg-richblack-900/70 py-3 pl-10 pr-10 text-sm text-richblack-5 placeholder:text-richblack-400 outline-none transition-all duration-150 focus:border-yellow-50/70 focus:ring-2 focus:ring-yellow-50/20"
              />
              <span
                onClick={() => setShowConfirmPassword((prev) => !prev)}
                className="absolute right-3 top-1/2 z-[10] -translate-y-1/2 cursor-pointer text-richblack-300 transition-colors hover:text-richblack-50"
              >
                {showConfirmPassword ? (
                  <AiOutlineEyeInvisible fontSize={20} />
                ) : (
                  <AiOutlineEye fontSize={20} />
                )}
              </span>
            </div>
          </label>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="group mt-3 flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-yellow-50 px-4 py-3 text-sm font-semibold text-richblack-900 shadow-[inset_0_1px_0_rgba(255,255,255,0.6),0_10px_24px_-8px_rgba(255,214,10,0.45)] transition-all duration-150 hover:brightness-105 active:scale-[0.98]"
        >
          <span>Create Account</span>
          <FiArrowRight className="transition-transform duration-150 group-hover:translate-x-0.5" />
        </button>

        {/* Switch to Login */}
        <p className="text-center text-xs text-richblack-300">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-yellow-50 hover:underline"
          >
            Log in
          </Link>
        </p>
      </form>
    </div>
  );
}

export default SignupForm;
