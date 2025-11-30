import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const Hero = () => {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (contentRef.current) {
      gsap.fromTo(
        contentRef.current.children,
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          stagger: 0.2,
          ease: "power3.out",
          delay: 0.3,
        }
      );
    }
  }, []);

  const scrollToGoals = () => {
    const element = document.getElementById("goals");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="hero" className="relative h-screen w-full  overflow-hidden">
      <div className="absolute inset-0">
        <motion.video
          alt="students studying classroom"
          src="https://c.animaapp.com/miiefgz5FDsNPW/img/ai_1.mp4"
          poster="https://c.animaapp.com/miiefgz5FDsNPW/img/ai_1-poster.png"
          className="w-full h-full object-cover"
          autoPlay
          loop
          muted
          playsInline
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/30 to-black/100" />
      </div>

      <div className="relative h-full max-w-container mx-auto px-8 flex items-center">
        <div className="w-full md:w-1/2" ref={contentRef}>
          <h1 className="text-h1 md:text-[56px] lg:text-[64px] font-bold mx-16 text-white mb-6">
            Learn from the best educators around the world
          </h1>
          <h5 className="text-h5 md:text-h4 text-white  mx-16 mb-8 max-w-xl">
            Join millions of learners achieving their goals with expert-led
            courses and interactive learning experiences.
          </h5>
          <Button
            onClick={scrollToGoals}
            className="bg-gray-600 mx-16 cursor-pointer text-white  px-4 "
          >
            Start Learning
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
