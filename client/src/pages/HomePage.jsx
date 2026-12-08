import ExploreSection from "../components/ExploreSection";

export default function HomePage() {
  return (
    <>
      <section className="mx-auto max-w-maxContent px-4 pt-14 pb-6 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-richblack-5 sm:text-5xl">
          Empower Your Future with{" "}
          <span className="text-blue-100">Coding Skills</span>
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base text-richblack-300">
          Learn at your own pace with hands-on projects, quizzes, and
          personalized feedback from instructors.
        </p>
      </section>
      <ExploreSection />
    </>
  );
}
