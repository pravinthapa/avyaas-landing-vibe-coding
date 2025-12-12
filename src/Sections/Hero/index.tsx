import { HeroContent } from "./components/HeroContent";


export const Hero = () => {
  return (
    <div className="relative text-[8.5px] bg-[url('https://image.prepladder.com/content/9AB1ZWsCo5CN3qwjJK071743660745.webp')] bg-no-repeat bg-cover box-border caret-transparent bg-bottom py-[34px] md:text-[10px] md:py-10 before:accent-auto before:bg-[url('https://image.prepladder.com/content/TRWdpwo3GBFOgWatnqiW1739166635.png')] before:bg-no-repeat before:bg-contain before:box-border before:caret-transparent before:text-slate-700 before:block before:text-[8.5px] before:not-italic before:normal-nums before:font-medium before:h-[161.5px] before:tracking-[normal] before:leading-[normal] before:list-outside before:list-disc before:pointer-events-auto before:absolute before:text-start before:indent-[0px] before:normal-case before:visible before:w-[42.5px] before:border-separate before:left-0 before:top-[42.5px] before:font-averta before:md:text-[10px] before:md:h-[190px] before:md:w-[75px] before:md:top-[50px] after:accent-auto after:bg-[url('https://image.prepladder.com/content/ITxC3qKk6mHsYZua4POf1739166785.png')] after:bg-no-repeat after:bg-contain after:box-border after:caret-transparent after:text-slate-700 after:block after:text-[8.5px] after:not-italic after:normal-nums after:font-medium after:h-[161.5px] after:tracking-[normal] after:leading-[normal] after:list-outside after:list-disc after:pointer-events-auto after:absolute after:text-start after:indent-[0px] after:normal-case after:translate-y-[-80.75px] after:visible after:w-[42.5px] after:border-separate after:right-0 after:top-[40%] after:font-averta after:md:text-[10px] after:md:h-[190px] after:md:translate-y-[-95px] after:md:w-[62px]">
      <div className="relative text-[8.5px] box-border caret-transparent max-w-[994.5px] text-center w-[90%] mx-auto md:text-[10px] md:max-w-[1170px]">
        <div className="text-[8.5px] box-border caret-transparent md:text-[10px]">
          <HeroContent />
        </div>
        <img
          alt="image"
          src="https://c.animaapp.com/miy4x760UuEdC1/assets/unxyU3Ob8DBrlDRpOw5n1743782794.png"
          className="text-[8.5px] box-border caret-transparent flex mb-[-34px] max-w-full w-full md:text-[10px] md:-mb-10"
        />
      </div>
    </div>
  );
};
