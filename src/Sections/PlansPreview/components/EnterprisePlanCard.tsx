import { Check, X, Gift, Mail } from "lucide-react";
import { FaLongArrowAltRight } from "react-icons/fa";

export const EnterprisePlanCard = () => {
  return (
    <div className="mt-16 bg-gradient-to-br from-slate-700 to-slate-800 rounded-3xl overflow-hidden shadow-2xl">
      <div className="text-center py-12 px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Enterprise Solution
        </h2>
        <p className="text-lg text-gray-300 mb-8">
          Complete B2B LMS platform for your institution
        </p>

        <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-8">
          <div className="bg-slate-600/50 backdrop-blur-sm rounded-2xl px-8 py-6 min-w-[280px]">
            <div className="text-sm text-gray-300 mb-2">
              One-time Installation
            </div>
            <div className="text-4xl font-bold text-white">NPR 100,000</div>
          </div>

          <div className="text-white text-3xl font-bold">+</div>

          <div className="bg-slate-600/50 backdrop-blur-sm rounded-2xl px-8 py-6 min-w-[280px]">
            <div className="text-sm text-gray-300 mb-2">Monthly Cost</div>
            <div className="text-4xl font-bold text-white">NPR 40,000</div>
            <div className="text-sm text-gray-400 mt-1">or NPR 500/user</div>
          </div>
        </div>

        <div className="inline-flex items-center cursor-pointer gap-2 bg-[#FF6B35] text-white px-8 py-4 rounded-full text-lg font-bold shadow-lg">
          <Gift className="w-6 h-6" />1 Month Free + Customization at no extra
          cost!
        </div>
      </div>

      <div className="bg-white px-8 py-12">
        <div className="grid md:grid-cols-2 max-w-4xl mx-auto">
          <div>
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <Check className="w-6 h-6 text-[#FF6B35]" />
              Includes:
            </h3>
            <ul className="space-y-4 text-xl">
              {[
                "White labeling",
                "Free maintenance",
                "Full support & SLA",
                "Customization options",
                "Web + iOS + Android apps",
                "Zoom integration",
                "Admin, Teacher, Student portals",
                "MCQ test builder with analytics",
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#FF6B35] flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <X className="w-6 h-6 text-gray-400" />
              Third Party Costs (not included):
            </h3>
            <ul className="space-y-4 text-xl">
              {[
                "Server costs (third party)",
                "Payment gateway fees",
                "SMS gateway costs",
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <X className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-600">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12 max-w-2xl mx-auto">
          <button className="bg-gradient-to-r from-[#FF6B35] to-[#FF8C5A] text-white font-bold flex items-center cursor-pointer gap-2.5 px-10 py-4 rounded-xl text-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
            Get Started Now  <FaLongArrowAltRight/>
          </button>

          <a
            href="mailto:sales@avyaas.com"
            className="flex items-center justify-center gap-2 bg-white text-slate-700 font-bold px-10 py-4 rounded-xl text-lg border-2 border-slate-700 hover:bg-slate-50 transition-all duration-300"
          >
            <Mail className="w-5 h-5" />
            Email Us
          </a>
        </div>
      </div>
    </div>
  );
};
