import { FooterBottom } from "./Components/FooterBottom";
import { FooterContent } from "./Components/FooterContent";


export const Footer = () => {
  return (
    <footer className="relative text-[8.5px] bg-slate-700 box-border caret-transparent z-[1] pt-[51px] pb-[59.5px] md:text-[10px] md:pt-[70px] md:pb-[60px]">
      <div className="relative text-[8.5px] box-border caret-transparent max-w-[994.5px] w-[90%] mx-auto md:text-[10px] md:max-w-[1170px]">
        <FooterContent />
        <FooterBottom />
      </div>
    </footer>
  );
};
