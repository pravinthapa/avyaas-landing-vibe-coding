import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { UsersIcon, VideoIcon, FileCheckIcon } from 'lucide-react';
import { Card } from './ui/card';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    id: 1,
    icon: UsersIcon,
    title: 'Learn from Top Educators',
    description: 'Access courses taught by India\'s best educators with years of teaching experience and proven track records.',
  },
  {
    id: 2,
    icon: VideoIcon,
    title: 'Interactive Live Classes',
    description: 'Engage in real-time learning with live classes, ask questions, and get instant feedback from instructors.',
  },
  {
    id: 3,
    icon: FileCheckIcon,
    title: 'Real Exam Practice Tests',
    description: 'Test your knowledge with mock exams designed to simulate actual test conditions and improve your performance.',
  },
];

const FeatureHighlights = () => {
  const cardsRef = useRef<HTMLDivElement>(null);

  // DEFAULT active = first card
  const [activeCard, setActiveCard] = useState<number>(1);

  useEffect(() => {
    if (cardsRef.current) {
      const cards = cardsRef.current.querySelectorAll('.feature-card');
      gsap.fromTo(
        cards,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: cardsRef.current,
            start: 'top 75%',
          },
        }
      );
    }
  }, []);

  return (
    <section id="features" className="mb-20 px-8 bg-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(hsl(160, 92%, 39%) 1px, transparent 1px), linear-gradient(90deg, hsl(160, 92%, 39%) 1px, transparent 1px)',
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      <div className="flex mx-20 flex-col">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block bg-primary/10 text-primary px-6 py-2 rounded-full text-[14px] font-semibold mb-6">
              WHY CHOOSE US
            </span>
            <h2 className="text-[48px] md:text-[56px] font-bold text-foreground mb-6">
              Learn with the <span className="text-primary">best platform</span>
            </h2>
            <p className="text-[18px] text-muted-foreground max-w-2xl mx-auto">
              Experience world-class education with features designed to help you succeed
            </p>
          </motion.div>
        </div>

        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            const isActive = activeCard === feature.id;

            return (
              <Card
                key={feature.id}
                className={`feature-card p-10 from-white to-muted/30 border-2 rounded-3xl h-full group relative overflow-hidden
                  ${isActive ? 'border-primary' : 'border-border hover:border-primary'}`}
                
                // hover गर्दा active card change हुन्छ
                onMouseEnter={() => setActiveCard(feature.id)}

                // hover हटेपछि फेरि default (1) मा फर्किन्छ
                onMouseLeave={() => setActiveCard(1)}
              >
                <motion.div
                  className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-bl-full"
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2, duration: 0.6 }}
                />

                <div className="flex flex-col gap-6 relative z-10">
                  <motion.div
                    className={`w-24 h-24 rounded-2xl flex items-center justify-center transition-all
                      ${isActive ? 'bg-primary' : 'bg-primary/10 group-hover:bg-primary'}`}
                    whileHover={{ rotate: [0, -10, 10, -10, 0], scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <IconComponent
                      className={`transition-colors ${isActive ? 'text-white' : 'text-primary group-hover:text-white'}`}
                      size={48}
                      strokeWidth={2}
                    />
                  </motion.div>

                  <div>
                    <h3
                      className={`text-[28px] font-bold mb-4 transition-colors
                        ${isActive ? 'text-primary' : 'text-foreground group-hover:text-primary'}`}
                    >
                      {feature.title}
                    </h3>
                    <p className="text-[16px] text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>

                <div
                  className={`absolute inset-0 rounded-3xl transition-opacity duration-500
                    ${isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}
                >
                  <div className="absolute inset-0 rounded-3xl border-2 border-primary animate-pulse-glow" />
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeatureHighlights;
