import HighlightText from "./HighlightText";
import Know_your_progress from "../../../assets/Images/Know_your_progress.png";
import Compare_with_others from "../../../assets/Images/Compare_with_others.png";
import Plan_your_lesson from "../../../assets/Images/Plan_your_lessons.png";
import CTAButton from "./Button";

const LearningLanguageSection = () => {
  return (
    <div className="mt-32.5 mb-15">
      <div className="flex flex-col gap-5 items-center">
        {/* Section Heading */}
        <div className="text-4xl font-semibold text-center">
          Your swiss knife for
          <HighlightText text={"learning any language"} />
        </div>

        {/* Section Subheading */}
        <div className="text-center text-richblack-600 mx-auto text-base font-medium w-[70%]">
          Using spin making learning multiple languages easy with 20+ languages
          realisitic voice-over, progress-tracking, custom schedule and more
        </div>

        {/* Overlapping Feature Preview Cards */}
        <div className="flex flex-col lg:flex-row items-center justify-center mt-8">
          <img
            src={Know_your_progress}
            alt="KnowYourProgressImage"
            className="object-contain relative z-0 lg:-mr-32"
          />

          <img
            src={Compare_with_others}
            alt="CompareWithOthersImage"
            className="object-contain relative z-10 lg:-mb-10 lg:mt-0 -mt-12"
          />

          <img
            src={Plan_your_lesson}
            alt="PlanYourLessonImage"
            className="object-contain relative z-0 lg:-ml-36 lg:-mt-5 -mt-16"
          />
        </div>

        {/* Bottom CTA Button */}
        <div className="w-fit">
          <CTAButton active={true} linkto={"/signup"}>
            <div>Learn more</div>
          </CTAButton>
        </div>
      </div>
    </div>
  );
};

export default LearningLanguageSection;
