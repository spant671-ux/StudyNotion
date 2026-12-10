import Instructor from "../../../assets/Images/Instructor.png";
import HighlightText from "./HighlightText";
import CTAButton from "./Button";
import { FaArrowRight } from "react-icons/fa";

const InstructorSection = () => {
  return (
    <div className="mt-16">
      <div className="flex gap-20 items-center">
        {/* Left Column: Instructor Image */}
        <div className="w-[50%]">
          <img
            src={Instructor}
            alt="Instructor Image"
            className="shadow-white"
          />
        </div>

        {/* Right Column: Heading, Description & CTA */}
        <div className="w-[50%] flex flex-col gap-10">
          {/* Section Heading */}
          <div className="text-4xl font-semibold w-[50%]">
            Become an
            <HighlightText text={"Instructor"} />
          </div>

          {/* Section Description */}
          <p className="font-medium text-[16px] w-[80%] text-richblack-300">
            Instructors from around the world teach millions of students on
            StudyNotion. We provide the tools and skills to teach what you love.
          </p>

          {/* CTA Button */}
          <div className="w-fit">
            <CTAButton active={true} linkto={"/signup"}>
              <div className="flex gap-2 items-center">
                Start Learning Today
                <FaArrowRight />
              </div>
            </CTAButton>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InstructorSection;
