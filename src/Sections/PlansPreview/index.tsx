import { Link } from "react-router-dom";
import { EnterprisePlanCard } from "./components/EnterprisePlanCard";

export const PlansPreview = () => {
  return (
    <div className="relative text-[8.5px] bg-gradient-to-b from-sky-50 to-white box-border caret-transparent py-[51px] md:text-[10px] md:py-[70px]">
      <div className="relative text-[8.5px] box-border caret-transparent max-w-[994.5px] w-[90%] mx-auto md:text-[10px] md:max-w-[1170px]">
        <div className="text-center mb-[30px] md:mb-[50px]">
          <h2 className="text-2xl font-bold box-border caret-transparent mb-4 md:text-[40px]">
            Choose Your Perfect Plan
          </h2>
          <p className="text-sm text-gray-600 md:text-lg">
            Flexible pricing options designed for every student's needs
          </p>
        </div>
        <EnterprisePlanCard />
        <div className="text-center mt-8">
          <Link
            to="/plans"
            className="text-white text-base font-bold bg-slate-700 inline-block px-10 py-3 rounded-lg hover:bg-slate-800 transition-colors"
          >
            View All Plans
          </Link>
        </div>
      </div>
    </div>
  );
};
