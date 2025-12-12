import { Footer } from "@/Sections/Footer";
import { Header } from "@/Sections/Header";
import { PlanCard } from "@/Sections/PlansPreview/components/PlanCard";
// import { PlanCard } from "@/Sections/PlansPreview/components/EnterprisePlanCard";
import { Check } from "lucide-react";

export const PlansPage = () => {
  const plans = [
    {
      name: "Basic",
      price: "NPR 9,999",
      duration: "3 Months",
      features: [
        "Access to video lectures",
        "Basic QBank access",
        "Study notes",
        "Email support",
      ],
      isPopular: false,
    },
    {
      name: "Pro",
      price: "NPR 24,999",
      duration: "12 Months",
      features: [
        "All Basic features",
        "Full QBank with audio",
        "Mock tests & GTs",
        "Image bank access",
        "Priority support",
        "Doubt clearing sessions",
      ],
      isPopular: true,
    },
    {
      name: "Premium",
      price: "NPR 39,999",
      duration: "24 Months",
      features: [
        "All Pro features",
        "Lifetime access to content",
        "1-on-1 mentorship",
        "Personalized study plan",
        "24/7 support",
        "Exclusive webinars",
      ],
      isPopular: false,
    },
  ];

  return (
    <div className="relative text-slate-700 text-[8.5px] not-italic normal-nums font-medium accent-auto box-border caret-transparent tracking-[normal] leading-[normal] list-outside list-disc overscroll-x-none overscroll-y-none pointer-events-auto scroll-smooth text-start indent-[0px] normal-case visible border-separate font-averta md:text-[10px]">
      <Header />
      <div className="relative text-[8.5px] bg-gradient-to-b from-sky-50 to-white box-border caret-transparent py-[51px] md:text-[10px] md:py-[70px]">
        <div className="relative text-[8.5px] box-border caret-transparent max-w-[994.5px] w-[90%] mx-auto md:text-[10px] md:max-w-[1170px]">
          <div className="text-center mb-[30px] md:mb-[50px]">
            <h1 className="text-3xl font-bold box-border caret-transparent mb-4 md:text-5xl">
              Choose Your Perfect Plan
            </h1>
            <p className="text-sm text-gray-600 md:text-lg">
              Flexible pricing options designed for every student's needs
            </p>
          </div>
          <div className="text-[8.5px] box-border caret-transparent gap-x-[17px] flex flex-wrap gap-y-[17px] justify-center mb-[50px] md:text-[10px] md:gap-x-5 md:gap-y-5">
            {plans.map((plan, index) => (
              <PlanCard key={index} {...plan} />
            ))}
          </div>
       
          <div className="bg-gradient-to-r from-sky-500 to-blue-600 rounded-2xl p-8 text-white text-center">
            <h2 className="text-2xl font-bold mb-4 md:text-3xl">
              Not sure which plan is right for you?
            </h2>
            <p className="text-lg mb-6">
              Try our 24-hour free trial and experience the Avyass difference
            </p>
            <button className="bg-white cursor-pointer text-xl text-sky-500 font-bold px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors">
              Start Free Trial
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};
