import { Shield, GraduationCap, Users } from "lucide-react";

export type EcosystemCardProps = {
  icon: "shield" | "graduation" | "users";
  iconBgColor: string;
  title: string;
  subtitle: string;
  subtitleColor: string;
  description: string;
  features: string[];
};

export const EcosystemCard = (props: EcosystemCardProps) => {
  const IconComponent =
    props.icon === "shield"
      ? Shield
      : props.icon === "graduation"
      ? GraduationCap
      : Users;

  return (
    <div className="text-[8.5px] bg-white box-border caret-transparent w-full border border-gray-200 rounded-3xl p-8 cursor-pointer transition-all duration-300 md:text-[10px] md:w-[calc(33.33%_-_20px)] md:p-10">
      <div
        className={`${props.iconBgColor} w-20 h-20 rounded-2xl flex items-center justify-center mb-6 shadow-lg md:w-24 md:h-24 md:mb-8`}
      >
        <IconComponent
          className="w-10 h-10 text-white md:w-12 md:h-12"
          strokeWidth={2}
        />
      </div>
      <h3 className="text-2xl font-bold mb-2 text-gray-900 md:text-[28px] md:mb-3">
        {props.title}
      </h3>
      <h4
        className={`text-lg font-bold mb-5 ${props.subtitleColor} md:text-xl md:mb-6`}
      >
        {props.subtitle}
      </h4>
      <p className="text-base text-gray-600 mb-6 leading-relaxed md:text-[17px] md:mb-8 md:leading-[1.7]">
        {props.description}
      </p>
      <ul className="space-y-3 md:space-y-4">
        {props.features.map((feature, index) => (
          <li key={index} className="flex items-start gap-3">
            <span className="text-[#FF6B35] text-xl font-bold mt-0.5 md:text-2xl">
              •
            </span>
            <span className="text-base text-gray-700 leading-relaxed md:text-[17px]">
              {feature}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};
  