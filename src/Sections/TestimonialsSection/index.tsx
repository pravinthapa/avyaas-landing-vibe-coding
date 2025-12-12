import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { TestimonialSlider } from "./components/TestimonialSlider";

export const TestimonialsSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = 10;

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <div className="text-[8.5px] bg-pink-50 box-border caret-transparent pt-[51px] pb-[34px] md:text-[10px] md:pt-[60px] md:pb-[40px]">
      <div className="relative text-[8.5px] bg-sky-100 box-border caret-transparent max-w-[994.5px] w-[90%] mx-auto p-4 rounded-[31.45px] md:text-[10px] md:max-w-[1170px] md:px-0 md:py-[60px] md:rounded-[37px]">
        <div className="text-[8.5px] box-border caret-transparent text-center mb-[30px] md:text-[10px] md:mb-[50px]">
          <h2 className="text-[22px] font-bold box-border caret-transparent mb-[6.8px] md:text-[32px] md:mb-2">
            Voices of Success: Our Toppers Speak
          </h2>
          <p className="text-sm box-border caret-transparent md:text-xl">
            Hear from the toppers, their real success stories of turning their
            dreams into reality!
          </p>
        </div>
        <div className="relative text-[8.5px]   box-border caret-transparent md:text-[10px]">
          <button
            onClick={prevSlide}
            className="absolute left-0 mt-48 -translate-y-1/2 z-10  cursor-pointer bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition-colors md:left-9"
          >
            <ChevronLeft className="w-6 h-6  text-slate-700" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute  mt-48 -translate-y-1/2 z-10 cursor-pointer bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition-colors md:right-4"
          >
            <ChevronRight className="w-6 h-6 cursor-pointer text-slate-700" />
          </button>
          <TestimonialSlider currentSlide={currentSlide} />
          <div className="text-[8.5px] items-center box-border caret-transparent flex h-[34px] justify-center mt-8 md:text-[10px] md:h-10">
            {Array.from({ length: totalSlides }).map((_, index) => (
              <div
                key={index}
                className="text-[8.5px] box-border caret-transparent md:text-[10px]"
              >
                <button
                  onClick={() => goToSlide(index)}
                  className={`text-black text-[13.3333px] font-normal caret-transparent text-center m-2 p-0 rounded-[50%] transition-all ${
                    currentSlide === index
                      ? "bg-cyan-200 h-[13.6px] w-[13.6px] md:h-4 md:w-4"
                      : "bg-white h-[10.2px] w-[10.2px] md:h-3 md:w-3"
                  }`}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="text-[8.5px] box-border caret-transparent flex justify-between md:text-[10px]">
        <img
          alt="image"
          src="https://c.animaapp.com/miy4x760UuEdC1/assets/Uyg9si7p5WFoMxTnt53W1739351954.png"
          className="text-[8.5px] self-end box-border caret-transparent max-w-full w-[100px] md:text-[10px] md:w-[246px]"
        />
        <div className="text-[8.5px] box-border caret-transparent md:text-[10px]">
          <img
            alt="image"
            src="https://c.animaapp.com/miy4x760UuEdC1/assets/qCrGtHvmpKmPp40BcJ6K1739352001.png"
            className="text-[8.5px] self-end box-border caret-transparent flex max-w-full w-[162px] md:text-[10px] md:w-[433px]"
          />
        </div>
      </div>
    </div>
  );
};
