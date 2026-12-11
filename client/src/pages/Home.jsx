import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import HighlightText from "../components/core/Homepage/HighlightText";
import CTAButton from "../components/core/Homepage/Button";
import Banner from "../assets/Images/banner.mp4";
import CodeBlocks from "../components/core/Homepage/CodeBlocks";
import TimelineSection from "../components/core/Homepage/TimelineSection";
import LearningLanguageSection from "../components/core/Homepage/LearningLanguageSection";
import Footer from "../components/common/Footer";
import InstructorSection from "../components/core/Homepage/InstructorSection";
import ExploreMore from "../components/core/Homepage/ExploreMore";

const Home = () => {
  return (
    <div>
      {/* Section 1: Hero, Video Banner, Code Blocks & Explore More */}
      <div className="relative mx-auto flex flex-col w-11/12 max-w-maxContent items-center text-white justify-between">
        {/* Become an Instructor Pill */}
        <Link to={"/signup"}>
          <div className="group mt-16 p-1 mx-auto rounded-full bg-richblack-800 font-bold text-richblack-200 shadow-[0_1px_0_0_rgba(255,255,255,0.25)] transition-all duration-200 hover:scale-95 hover:shadow-none w-fit">
            <div className="flex items-center gap-2 rounded-full px-10 py-1.25 text-sm sm:text-base group-hover:bg-richblack-900">
              <p>Become an Instructor</p>
              <FaArrowRight />
            </div>
          </div>
        </Link>

        {/* Hero Heading */}
        <div className="text-center text-3xl sm:text-4xl font-semibold mt-7">
          Empower your Future with
          <HighlightText text={"Coding Skills"} />
        </div>

        {/* Hero Subheading */}
        <div className="mt-4 w-[90%] max-w-228.25 text-center text-base sm:text-lg font-bold text-richblack-300">
          With our online coding courses, you can learn at your own pace, from
          anywhere in the world, and get access to a wealth of resources,
          including hands-on projecrs, quizzes and personalised feedback from
          instructors.
        </div>

        {/* Hero CTA Buttons */}
        <div className="flex gap-7 mt-8">
          <CTAButton active={true} linkto={"/signup"}>
            Learn More
          </CTAButton>

          <CTAButton active={false} linkto={"/login"}>
            Book a Demo
          </CTAButton>
        </div>

        {/* Hero Banner Video */}
        <div className="mx-3 my-12 shadow-[10px_-5px_50px_-5px] shadow-blue-200">
          <video
            className="shadow-[20px_20px_rgba(255,255,255)]"
            muted
            loop
            autoPlay
            src={Banner}
            type="video/mp4"
          />
        </div>

        {/* Code Section 1 */}
        <div>
          <CodeBlocks
            position={"lg:flex-row"}
            heading={
              <div className="text-4xl font-semibold">
                Unlock your
                <HighlightText text={"coding potential "} />
                with our online courses
              </div>
            }
            subheading={
              "Our courses are designed and taught by industry experts who have years of experience in coding and are passionate about sharing their knowledge with you."
            }
            ctabtn1={{
              btnText: "Try it yourself",
              linkto: "/signup",
              active: true,
            }}
            ctabtn2={{
              btnText: "Learn more",
              linkto: "/login",
              active: false,
            }}
            codeblock={`<!DOCTYPE html>\n<html>\n<head><title>Example</title><link rel="stylesheet" href="styles.css">\n</head>\n<body>\n<h1><a href="/">Header</a></h1>\n<nav><a href="one/">One</a><a href="two/">Two</a><a href="three/">Three</a>\n</nav>`}
            backgroundGradient={
              <div className="pointer-events-none absolute -top-6 -left-6 w-93 h-64.25 rounded-full bg-linear-to-br from-[#8A2BE2]/25 via-[#FFA500]/25 to-[#F8F8FF]/10 blur-2xl opacity-70" />
            }
            codeColor={"text-yellow-25"}
          />
        </div>

        {/* Code Section 2 */}
        <div>
          <CodeBlocks
            position={"lg:flex-row-reverse"}
            heading={
              <div className="w-full text-4xl font-semibold lg:w-[60%]">
                Start
                <HighlightText text={"coding in seconds"} />
              </div>
            }
            subheading={
              "Go ahead, give it a try. Our hands-on learning environment means you'll be writing real code from your very first lesson."
            }
            ctabtn1={{
              btnText: "Continue Lesson",
              linkto: "/signup",
              active: true,
            }}
            ctabtn2={{
              btnText: "Learn More",
              linkto: "/login",
              active: false,
            }}
            codeblock={`<!DOCTYPE html>\n<html>\n<head><title>Example</title><link rel="stylesheet" href="styles.css">\n</head>\n<body>\n<h1><a href="/">Header</a></h1>\n<nav><a href="one/">One</a><a href="two/">Two</a><a href="three/">Three</a>\n</nav>`}
            backgroundGradient={
              <div className="pointer-events-none absolute -top-6 -left-6 w-93 h-64.25 rounded-full bg-linear-to-br from-[#1FA2FF]/20 via-[#12D8FA]/20 to-[#A6FFCB]/10 blur-2xl opacity-70" />
            }
            codeColor={"text-yellow-25"}
          />
        </div>

        {/* Interactive Course Explorer */}
        <ExploreMore />
      </div>

      {/* Section 2: Catalog Banner, Skills Intro, Timeline & Language Learning */}
      <div className="bg-pure-greys-5 text-richblack-700">
        {/* Patterned Background CTA Band */}
        <div className="homepage_bg h-77.5">
          <div className="w-11/12 flex max-w-maxContent flex-col items-center justify-between gap-5 mx-auto">
            {/* Spacer for overlapping ExploreMore cards */}
            <div className="h-37.5"></div>

            {/* Catalog CTA Buttons */}
            <div className="flex gap-7 text-white">
              <CTAButton active={true} linkto={"/signup"}>
                <div className="flex items-center gap-3">
                  Explore Full Catalog
                  <FaArrowRight />
                </div>
              </CTAButton>

              <CTAButton active={false} linkto={"/signup"}>
                <div>Learn more</div>
              </CTAButton>
            </div>
          </div>
        </div>

        {/* Light Section Content */}
        <div className="mx-auto w-11/12 max-w-maxContent flex flex-col items-center justify-between gap-5">
          {/* Job-Demand Skills Header Row */}
          <div className="flex flex-row gap-5 mb-10 mt-23.75">
            <div className="text-4xl font-semibold w-[45%]">
              Get the skills you need for a
              <HighlightText text={"job that is in demand"} />
            </div>

            <div className="flex flex-col gap-10 w-[40%] items-start">
              <div className="text-[16px]">
                The modern StudyNotion is the dictates on its own terms. Today,
                to be a competitive specialist requires more than professional
                skills.
              </div>

              <CTAButton active={true} linkto={"/signup"}>
                <div>Learn more</div>
              </CTAButton>
            </div>
          </div>

          <TimelineSection />

          <LearningLanguageSection />
        </div>
      </div>

      {/* Section 3: Instructor & Learner Reviews */}
      <div className="w-11/12 mx-auto max-w-maxContent flex flex-col items-center justify-between gap-8 bg-richblack-900 text-white">
        <InstructorSection />

        <h2 className="text-center text-4xl font-semibold mt-10">
          Review from other learners
        </h2>

        {/* Review Slider */}
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Home;
