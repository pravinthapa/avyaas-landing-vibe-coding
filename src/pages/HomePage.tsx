
import { MobileAppBanner } from "@/components/MobileAppBanner";
import { AppDownloadDesktop } from "@/components/AppDownloadDesktop";
import { AppDownloadMobile } from "@/components/AppDownloadMobile";
import { Header } from "@/Sections/Header";
import { Hero } from "@/Sections/Hero";
import { FeaturesSection } from "@/Sections/FeaturesSection";
import { ProblemsSection } from "@/Sections/ProblemsSection";
import { TestimonialsSection } from "@/Sections/TestimonialsSection";
import { EcosystemSection } from "@/Sections/EcosystemSection";
import { BlogPreview } from "@/Sections/BlogPreview";
import { PlansPreview } from "@/Sections/PlansPreview";
import { Footer } from "@/Sections/Footer";

export const HomePage = () => {
  return (
    <div className="relative text-slate-700 text-[8.5px] not-italic normal-nums font-medium accent-auto box-border caret-transparent tracking-[normal] leading-[normal] list-outside list-disc overscroll-x-none overscroll-y-none pointer-events-auto scroll-smooth text-start indent-[0px] normal-case visible border-separate font-averta md:text-[10px]">
      <Header />
      <MobileAppBanner />
      <Hero />
      <AppDownloadMobile />
      <AppDownloadDesktop />
      <FeaturesSection />
      <ProblemsSection />
      <EcosystemSection />
      <TestimonialsSection />
      <BlogPreview />
      <PlansPreview />
      <Footer />
      <div className="text-[8.5px] box-border caret-transparent flex justify-center w-full md:text-[10px]">
        {/* <CookieBanner /> */}
      </div>
    </div>
  );
};
