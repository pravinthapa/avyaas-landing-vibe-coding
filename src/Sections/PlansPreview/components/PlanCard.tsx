import { Link } from "react-router-dom";
import { Check } from "lucide-react";

export type PlanCardProps = {
  name: string;
  price: string;
  duration: string;
  features: string[];
  isPopular: boolean;
};

export const PlanCard = (props: PlanCardProps) => {
  return (
    <div className={`text-[8.5px] bg-white box-border caret-transparent w-full border-2 rounded-[13.6px] p-6 relative md:text-[10px] md:w-[calc(33.33%_-_20px)] md:rounded-2xl md:p-8 ${
      props.isPopular ? "border-sky-500 shadow-xl scale-105" : "border-gray-200"
    }`}>
      {props.isPopular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-sky-500 text-white text-xs font-bold px-4 py-1 rounded-full md:text-sm">
          Most Popular
        </div>
      )}
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold mb-2 md:text-2xl">{props.name}</h3>
        <div className="text-3xl font-bold text-sky-500 mb-1 md:text-4xl">
          {props.price}
        </div>
        <div className="text-sm text-gray-600 md:text-base">{props.duration}</div>
      </div>
      <ul className="space-y-3 mb-6">
        {props.features.map((feature, index) => (
          <li key={index} className="flex items-start gap-2">
            <Check className="w-5 h-5 text-sky-500 flex-shrink-0 mt-0.5" />
            <span className="text-xl md:text-base">{feature}</span>
          </li>
        ))}
      </ul>
      <Link
        to="/plans"
        className={`block text-center font-bold py-3 rounded-lg transition-colors ${
          props.isPopular
            ? "bg-sky-500 text-white hover:bg-sky-600"
            : "bg-gray-100 text-slate-700 hover:bg-gray-200"
        }`}
      >
        Get Started
      </Link>
    </div>
  );
};
