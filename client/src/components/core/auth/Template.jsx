import { useSelector } from "react-redux";
import { motion, useReducedMotion } from "motion/react";
import frameImg from "../../../assets/Images/frame.png";
import LoginForm from "./LoginForm";
import SignupForm from "./SignupForm";

function Template({ title, description1, description2, image, formType }) {
  const { loading } = useSelector((state) => state.auth);
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="relative grid min-h-[calc(100vh-3.5rem)] place-items-center overflow-hidden py-10">
      {/* Subtle Ambient Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(18,216,250,0.12),transparent_70%)] blur-2xl"
      />

      {loading ? (
        <div className="spinner"></div>
      ) : (
        <div className="relative z-10 mx-auto flex w-11/12 max-w-maxContent flex-col-reverse items-center justify-between gap-y-12 py-6 md:flex-row md:gap-x-12 md:gap-y-0">
          {/* Left Column: Frosted Glass Auth Card */}
          <motion.div
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, transform: "translateY(12px)" }
            }
            animate={{ opacity: 1, transform: "translateY(0px)" }}
            transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
            className="mx-auto w-11/12 max-w-[480px] rounded-2xl border border-white/10 bg-richblack-800/45 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_24px_60px_-15px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:p-8 md:mx-0"
          >
            <h1 className="text-[1.875rem] font-semibold leading-[2.375rem] tracking-[-0.02em] text-richblack-5">
              {title}
            </h1>

            <p className="mt-3 text-[1rem] leading-[1.55rem]">
              <span className="text-richblack-200">{description1}</span>{" "}
              <span className="font-edu-sa font-bold italic text-blue-100">
                {description2}
              </span>
            </p>

            {formType === "signup" ? <SignupForm /> : <LoginForm />}
          </motion.div>

          {/* Right Column: Static Decorative Frame & Student Image */}
          <div className="relative mx-auto w-11/12 max-w-[450px] md:mx-0">
            <img
              src={frameImg}
              alt="Pattern"
              width={558}
              height={504}
              loading="lazy"
              className="rounded-xl opacity-85"
            />
            <img
              src={image}
              alt="Students"
              width={558}
              height={504}
              loading="lazy"
              className="absolute -top-4 right-4 z-10 rounded-xl border border-white/10 shadow-[0_24px_60px_-15px_rgba(18,216,250,0.22)]"
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default Template;
