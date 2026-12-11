import { motion, useReducedMotion } from "motion/react";

export default function Tab({ tabData, field, setField }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="my-6 inline-flex rounded-full border border-white/10 bg-richblack-900/80 p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
      {tabData.map((tab) => {
        const isActive = field === tab.type;

        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => setField(tab.type)}
            className={`relative cursor-pointer rounded-full px-5 py-2 text-sm font-medium transition-colors duration-150 ${
              isActive
                ? "text-richblack-900"
                : "text-richblack-200 hover:text-richblack-5"
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="authActiveTab"
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { type: "spring", duration: 0.35, bounce: 0.15 }
                }
                className="absolute inset-0 rounded-full bg-yellow-50 shadow-[0_4px_14px_rgba(255,214,10,0.3)]"
              />
            )}
            <span className="relative z-10">{tab?.tabName}</span>
          </button>
        );
      })}
    </div>
  );
}
