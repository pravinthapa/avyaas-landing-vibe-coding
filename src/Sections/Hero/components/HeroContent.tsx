import { Link } from "react-router-dom";

export const HeroContent = () => {
  return (
    <div className="text-[8.5px] box-border caret-transparent max-w-[557.6px]  mx-auto md:text-[10px] md:max-w-[656px] md:mb-8">
      <h1 className="text-2xl font-bold box-border caret-transparent leading-[26.4px] mb-[13.6px] md:text-5xl md:leading-[52.8px] md:mb-4">
        Nepal's Biggest
        <span className="text-sky-400 text-2xl box-border caret-transparent leading-[26.4px] md:text-5xl md:leading-[52.8px]">
          Learning Platform
        </span>
        for Exam Success{" "}
      </h1>
      <p className="text-sm box-border caret-transparent leading-[19.6px] mb-[27.2px] md:text-lg md:leading-[25.2px] md:mb-8">
        Avyaas is your ultimate learning companion, bringing high-quality exam
        preparation right to your fingertips. From MBBS and Engineering entrance
        exams to postgraduate medical courses, Avyaas offers interactive
        lessons, live classes, and a vast question bank to help you succeed.
      </p>
      <Link
        to="/plans"
        className="text-white text-[13.6px] font-bold bg-slate-700 box-border caret-transparent inline-block border border-slate-700 px-[34px] py-[11.05px] rounded-[6.8px] border-solid md:text-base md:px-10 md:py-[13px] md:rounded-lg hover:bg-slate-800"
      >
        Enrol now
      </Link>
    </div>
  );
};
