import { FeatureCard } from "./components/FeatureCard";
import { FeatureGrid } from "./components/FeatureGrid";


export const FeaturesSection = () => {
  return (
    <div className="relative text-[8.5px] bg-[url('https://image.prepladder.com/content/wjRjFUtNNTHWBcrvLYfm1739169929.png')] bg-no-repeat bg-size-[100%_100%] box-border caret-transparent mt-[-34px] z-[-1] pt-[34px] md:text-[10px] md:z-auto md:mt-0 md:pt-0 before:accent-auto before:bg-[url('https://image.prepladder.com/content/eWo4BBxFMf1oHYhi5pOS1739166254.png')] before:bg-no-repeat before:bg-contain before:box-border before:caret-transparent before:text-slate-700 before:block before:text-[8.5px] before:not-italic before:normal-nums before:font-medium before:h-[136px] before:left-[-34px] before:tracking-[normal] before:leading-[normal] before:list-outside before:list-disc before:pointer-events-auto before:absolute before:text-start before:indent-[0px] before:normal-case before:visible before:w-[90.1px] before:z-[1] before:border-separate before:top-[535.5px] before:font-averta before:md:text-[10px] before:md:h-40 before:md:w-44 before:md:left-auto before:md:top-[600px] after:accent-auto after:bg-[url('https://image.prepladder.com/content/ITxC3qKk6mHsYZua4POf1739166785.png')] after:bg-no-repeat after:bg-contain after:box-border after:caret-transparent after:text-slate-700 after:block after:text-[8.5px] after:not-italic after:normal-nums after:font-medium after:h-[136px] after:tracking-[normal] after:leading-[normal] after:list-outside after:list-disc after:pointer-events-auto after:absolute after:text-start after:indent-[0px] after:normal-case after:visible after:w-[56.1px] after:z-[1] after:border-separate after:right-0 after:top-[680px] after:font-averta after:md:text-[10px] after:md:h-40 after:md:w-[66px] after:md:top-[800px]">
      <div className="relative text-[8.5px] box-border caret-transparent max-w-[994.5px] w-[90%] mx-auto md:text-[10px] md:max-w-[1170px]">
        <h2 className="text-2xl font-bold box-border caret-transparent inline-block max-w-[510px] text-center w-full mb-[30.6px] mx-auto pt-[34px] md:text-[40px] md:max-w-[600px] md:mb-[53px] md:pt-0">
          How{" "}
          <span className="text-2xl bg-clip-text bg-[linear-gradient(89.69deg,rgb(255,0,184)_27.21%,rgb(0,163,255)_54.68%)] box-border caret-transparent md:text-[40px]">
            Avyaas{" "}
          </span>
          is moving the education forward
        </h2>
        <FeatureCard
          title="Smarter Video Lectures"
          description="Switch to a faster way to learn and retain with 15% shorter, high-retention video lectures using animations, 3D models & real patient cases, curated by Nepal's top educators."
          videoSrc="https://image.prepladder.com/content/jKUdfYtaxJBo8pm01NpL1739366889.mp4"
          videoPoster="https://c.animaapp.com/miy4x760UuEdC1/assets/ziam5PId4n9XqXKdJW2N1736254533.png"
          layout=""
        />
        <FeatureGrid />
        <FeatureCard
          title="Structured Notes"
          description="Dive into concise and well-structured notes, seamlessly aligned with lectures, featuring high-quality images, medical illustrations, flowcharts & mind maps for ultimate clarity & recall."
          videoSrc="https://image.prepladder.com/content/JoDfzcKiTSYrqm7zhTk21739429188.mp4"
          videoPoster="https://c.animaapp.com/miy4x760UuEdC1/assets/QO3CYnIdQ3Zmc5R3l4Qd1739353096.png"
          layout="order-2"
        />
      </div>
      <div className="text-[8.5px] box-border caret-transparent mt-0 md:text-[10px] md:mt-[-60px]">
        <img
          alt="image"
          src="https://c.animaapp.com/miy4x760UuEdC1/assets/1OId29JICvFE7oOwjBlb1739442596.png"
          className="text-[8.5px] box-border caret-transparent flex max-w-full w-full md:text-[10px]"
        />
      </div>
    </div>
  );
};
