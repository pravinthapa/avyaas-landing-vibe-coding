import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SmartphoneIcon, TabletIcon, MonitorIcon } from "lucide-react";
import { motion } from "framer-motion";
import image from "../assets/app-removebg-preview.png";
import image2 from "../assets/google_play.png";

gsap.registerPlugin(ScrollTrigger);

const AppDownload = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (sectionRef.current) {
      gsap.fromTo(
        sectionRef.current.querySelectorAll(".animate-fade"),
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          },
        }
      );
    }
  }, []);

  return (
    <section
      id="app"
      ref={sectionRef}
      className="mx-20 md:py-24 px-8 from-muted/20 to-background"
    >
      <div className="max-w-container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade">
            <h2 className="text-h2 md:text-[40px] font-bold text-foreground mb-6">
              Learn anytime, anywhere
            </h2>

            <p className="text-body text-muted-foreground mb-8 leading-relaxed">
              Download our app and access thousands of courses on your mobile
              device, tablet, or desktop. Learn at your own pace with offline
              downloads and seamless syncing across all your devices.
            </p>

            <div className="flex gap-6 mb-8">
              <div className="flex items-center gap-3">
                <SmartphoneIcon
                  className="text-secondary"
                  size={32}
                  strokeWidth={1.5}
                />
                <span className="text-body text-foreground">Mobile</span>
              </div>
              <div className="flex items-center gap-3">
                <TabletIcon
                  className="text-secondary"
                  size={32}
                  strokeWidth={1.5}
                />
                <span className="text-body text-foreground">Tablet</span>
              </div>
              <div className="flex items-center gap-3">
                <MonitorIcon
                  className="text-secondary"
                  size={32}
                  strokeWidth={1.5}
                />
                <span className="text-body text-foreground">Desktop</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <motion.button
                className="bg-primary text-primary-foreground px-4 py-2 rounded-xl hover:bg-primary/90 transition-all duration-200 cursor-pointer shadow-lg hover:shadow-primary/50 group"
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="flex items-center gap-3">
                  <img
                    src={image}
                    alt="App Logo"
                    className="h-10 object-contain"
                  />
                </div>
              </motion.button>

              <motion.button
                className="bg-secondary text-secondary-foreground px-4 py-2 rounded-xl hover:bg-secondary/90 transition-all duration-200 cursor-pointer shadow-lg hover:shadow-secondary/50 group"
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="flex items-center gap-3">
                  <img
                    src={image2}
                    alt="Google Play"
                    className="h-10  object-contain"
                  />
                </div>
              </motion.button>
            </div>
          </div>

          <motion.div
            className="animate-fade relative"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <motion.img
              src="https://c.animaapp.com/miiefgz5FDsNPW/img/ai_5.png"
              alt="app mockup devices"
              className="w-full h-auto rounded-lg relative z-10"
              loading="lazy"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            />

            <div className="absolute inset-0 from-primary/20 to-secondary/20 blur-3xl -z-10 animate-pulse-glow" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AppDownload;
