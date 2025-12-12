import { EcosystemCard } from "./components/EcosystemCard";

export const EcosystemSection = () => {
  return (
    <div className="relative text-[8.5px] bg-white box-border caret-transparent py-[51px] md:text-[10px] md:py-[70px]">
      <div className="relative text-[8.5px] box-border caret-transparent max-w-[994.5px] w-[90%] mx-auto md:text-[10px] md:max-w-[1170px]">
        <div className="text-center mb-[30px] md:mb-[50px]">
          <h4 className="text-[#FF6B35] text-sm font-bold uppercase tracking-wider mb-4 md:text-base">
            AVYAAS ECOSYSTEM
          </h4>
          <h2 className="text-3xl font-bold mb-4 md:text-[40px] leading-tight">
            A Unified Platform for{" "}
            <span className="text-[#FF6B35]">Every Role</span>
          </h2>
          <p className="text-base text-gray-600 max-w-[800px] mx-auto leading-relaxed md:text-lg">
            Connecting teachers, students, and administrators through
            cloud-based technology — whether you're an admin, teacher, or
            student.
          </p>
        </div>
        <div className="text-[8.5px] box-border caret-transparent gap-x-[17px] flex flex-wrap gap-y-[17px] md:text-[10px] md:gap-x-5 md:gap-y-5">
          <EcosystemCard
            icon="shield"
            iconBgColor="bg-slate-700"
            title="For Administrators"
            subtitle="Complete Control & Oversight"
            subtitleColor="text-[#FF6B35]"
            description="Manage your entire institution from a single dashboard. Handle user roles, subscriptions, content approval, and access real-time analytics to make data-driven decisions."
            features={[
              "Manage users, content, subscriptions",
              "Track KPIs and performance metrics",
              "Configure branding & plans",
              "Revenue analytics & reports",
            ]}
          />
          <EcosystemCard
            icon="graduation"
            iconBgColor="bg-[#FF6B35]"
            title="For Teachers"
            subtitle="Powerful Teaching Tools"
            subtitleColor="text-[#FF6B35]"
            description="Create engaging content, conduct live classes via Zoom, design assessments, and track student progress — all from an intuitive interface."
            features={[
              "Manage courses and tests",
              "Monitor student analytics",
              "Host live classes via Zoom",
              "Create question banks",
            ]}
          />
          <EcosystemCard
            icon="users"
            iconBgColor="bg-teal-500"
            title="For Students"
            subtitle="Seamless Learning Experience"
            subtitleColor="text-[#FF6B35]"
            description="Access courses, join live classes, take tests, and track progress across any device. A unified learning experience designed for engagement."
            features={[
              "Access courses, videos, quizzes",
              "Track progress & leaderboards",
              "Join discussions and polls",
              "Practice & question bank",
            ]}
          />
        </div>
      </div>
    </div>
  );
};
