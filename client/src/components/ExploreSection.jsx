import { useState } from "react";
import { HomePageExplore } from "../data/homepage-explore";

export default function ExploreSection() {
  const tabs = HomePageExplore.map((group) => group.tag);
  const [currentTab, setCurrentTab] = useState(tabs[0] ?? "");
  const [selectedCourse, setSelectedCourse] = useState(
    HomePageExplore[0]?.courses[0]?.heading ?? ""
  );

  const activeGroup = HomePageExplore.find((group) => group.tag === currentTab);
  const courses = activeGroup?.courses ?? [];

  function handleTabChange(tag) {
    const nextGroup = HomePageExplore.find((group) => group.tag === tag);
    setCurrentTab(tag);
    setSelectedCourse(nextGroup?.courses[0]?.heading ?? "");
  }

  return (
    <section className="mx-auto max-w-maxContent px-4 py-12">
      <div className="text-center">
        <h2 className="text-3xl font-semibold text-richblack-5">
          Unlock the <span className="text-caribbeangreen-100">Power of Code</span>
        </h2>
        <p className="mt-2 text-sm text-richblack-300">
          Learn to build anything you can imagine
        </p>
      </div>

      <div className="mx-auto mt-8 flex w-fit flex-wrap justify-center gap-1 rounded-full border border-richblack-700 bg-richblack-800 p-1">
        {tabs.map((tab) => {
          const isSelected = tab === currentTab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => handleTabChange(tab)}
              className={`cursor-pointer rounded-full px-5 py-2 text-sm font-medium transition-colors ${
                isSelected
                  ? "bg-richblack-900 text-richblack-5"
                  : "text-richblack-200 hover:text-richblack-5"
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {courses.map((course) => {
          const isCurrent = course.heading === selectedCourse;
          return (
            <article
              key={course.heading}
              onClick={() => setSelectedCourse(course.heading)}
              className={`flex cursor-pointer flex-col justify-between rounded-lg p-6 transition-all ${
                isCurrent
                  ? "bg-white text-richblack-800 shadow-[12px_12px_0_0_#FFD60A]"
                  : "bg-richblack-800 text-richblack-25 hover:bg-richblack-700"
              }`}
            >
              <div>
                <h3
                  className={`text-lg font-semibold ${
                    isCurrent ? "text-richblack-800" : "text-richblack-25"
                  }`}
                >
                  {course.heading}
                </h3>
                <p
                  className={`mt-3 text-sm leading-relaxed ${
                    isCurrent ? "text-richblack-500" : "text-richblack-300"
                  }`}
                >
                  {course.description}
                </p>
              </div>

              <div
                className={`mt-8 flex items-center justify-between border-t border-dashed pt-4 text-xs font-medium ${
                  isCurrent
                    ? "border-richblack-100 text-blue-500"
                    : "border-richblack-600 text-richblack-300"
                }`}
              >
                <span>{course.level}</span>
                <span>{course.lessionNumber} Lessons</span>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
