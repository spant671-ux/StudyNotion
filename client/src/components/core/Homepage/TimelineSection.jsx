import Logo1 from "../../../assets/TimeLineLogo/Logo1.svg";
import Logo2 from "../../../assets/TimeLineLogo/Logo2.svg";
import Logo3 from "../../../assets/TimeLineLogo/Logo3.svg";
import Logo4 from "../../../assets/TimeLineLogo/Logo4.svg";
import timelineImage from "../../../assets/Images/TimelineImage.png";

const timeline = [
  {
    Logo: Logo1,
    Heading: "Leadership",
    Description: "Full committed to the success company",
  },
  {
    Logo: Logo2,
    Heading: "Responsibility",
    Description: "Students will always be our top priority",
  },
  {
    Logo: Logo3,
    Heading: "Flexibility",
    Description: "The ability to switch is an important skill",
  },
  {
    Logo: Logo4,
    Heading: "Solve the problem",
    Description: "Code your way to a solution",
  },
];

const TimelineSection = () => {
  return (
    <div>
      <div className="flex gap-15 items-center">
        {/* Left Column: Timeline Milestones & Connector Lines */}
        <div className="w-[45%] flex flex-col gap-3">
          {timeline.map((element, index) => {
            return (
              <div className="flex flex-col gap-3" key={index}>
                {/* Milestone Row (Icon Badge + Text) */}
                <div className="flex gap-6 items-center">
                  {/* Circular White Icon Badge */}
                  <div className="w-12.5 h-12.5 bg-white rounded-full flex items-center justify-center shadow-[0_0_62px_0_#00000012]">
                    <img src={element.Logo} alt={element.Heading} />
                  </div>

                  {/* Milestone Title & Description */}
                  <div>
                    <h2 className="font-semibold text-[18px]">
                      {element.Heading}
                    </h2>
                    <p className="text-base">{element.Description}</p>
                  </div>
                </div>

                {/* Vertical Connector Line Between Icons */}
                {index !== timeline.length - 1 && (
                  <div className="w-12.5 flex justify-center">
                    <div className="h-10 w-0.5 bg-white shadow-[0_0_6px_rgba(0,0,0,0.35)]" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Right Column: Timeline Image, Side Glow & Stats Badge */}
        <div className="relative w-fit h-fit">
          {/* Side-only Ambient Blue Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 -translate-y-1/2 -inset-x-6 h-[65%] rounded-full bg-linear-to-r from-[#9CECFB]/70 via-[#65C7F7]/50 to-[#9CECFB]/70 blur-2xl"
          />

          <img
            src={timelineImage}
            alt="timelineImage"
            className="relative z-10 shadow-[20px_20px_0px_0px] shadow-white object-cover h-fit"
          />

          {/* Overlapping Green Stats Card */}
          <div className="absolute z-20 bg-caribbeangreen-700 flex text-white uppercase py-7 left-[50%] translate-x-[-50%] translate-y-[-50%]">
            {/* Years of Experience Stat */}
            <div className="flex gap-5 items-center border-r border-caribbeangreen-300 px-7">
              <p className="text-3xl font-bold">10</p>
              <p className="text-caribbeangreen-300 text-sm">
                Years of Experience
              </p>
            </div>

            {/* Types of Courses Stat */}
            <div className="flex gap-5 items-center px-7">
              <p className="text-3xl font-bold">250</p>
              <p className="text-caribbeangreen-300 text-sm">
                Types of Courses
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TimelineSection;
