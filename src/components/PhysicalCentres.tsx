import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPinIcon } from 'lucide-react';
import { Button } from './ui/button';

gsap.registerPlugin(ScrollTrigger);

const PhysicalCentres = () => {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (contentRef.current) {
      gsap.fromTo(
        contentRef.current.children,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: contentRef.current,
            start: 'top 75%',
          },
        }
      );
    }
  }, []);

  return (
    <section id="centres" className="relative  md:py-32 px-8 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://c.animaapp.com/miiefgz5FDsNPW/img/ai_6.png"
          alt="education building campus"
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/50 to-black/100" />
      </div>

      <div className="relative">
        <div ref={contentRef} className="w-[1000px]">
          <div className="flex mx-20  items-center gap-3 mb-6">
            <MapPinIcon className="text-white" size={40} strokeWidth={1.5} />
            <h2 className=" md:text-[40px] font-bold text-white">
              Visit our physical centres
            </h2>
          </div>
          <p className="text-h5 text-white mb-8 mx-20 leading-relaxed">
            Experience in-person learning at our state-of-the-art educational centres. Get personalized guidance, access to study materials, and connect with fellow learners in a conducive learning environment.
          </p>
          <Button className="bg-secondary cursor-pointer hover:bg-[#08BF82] hover:text-white text-secondary-foreground mx-20 px-8 py-6 h-auto text-h5">
            Find a Centre
          </Button>
        </div>
      </div>
    </section>
  );
};

export default PhysicalCentres;
