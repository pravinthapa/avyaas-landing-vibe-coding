import { Navbar } from "@/sections/Header/components/Navbar";

export const Header = () => {
  return (
    <header className="sticky text-[8.5px] backdrop-blur-lg bg-[linear-gradient(rgb(255,255,255),rgba(255,255,255,0.47))] shadow-[rgba(233,238,242,0.4)_0px_10px_24px_0px] box-border caret-transparent w-full z-10 py-[6.8px] top-0 md:text-[10px] md:py-[15px]">
      <Navbar />
    </header>
  );
};
