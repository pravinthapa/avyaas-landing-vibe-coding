import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BookOpenIcon, UsersIcon, AwardIcon, TrendingUpIcon, GlobeIcon } from 'lucide-react';
import { motion } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { id: 1, icon: BookOpenIcon, value: 10000, suffix: '+', label: 'Courses' },
  { id: 2, icon: UsersIcon, value: 500, suffix: '+', label: 'Top Educators' },
  { id: 3, icon: AwardIcon, value: 5000000, suffix: '+', label: 'Students' },
  { id: 4, icon: TrendingUpIcon, value: 95, suffix: '%', label: 'Success Rate' },
  { id: 5, icon: GlobeIcon, value: 50, suffix: '+', label: 'Countries' },
];

const StatsSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [animatedValues, setAnimatedValues] = useState<{ [key: number]: number }>({});

  useEffect(() => {
    if (sectionRef.current) {
      const initialValues: { [key: number]: number } = {};
      stats.forEach((stat) => {
        initialValues[stat.id] = 0;
      });
      setAnimatedValues(initialValues);

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 70%',
        onEnter: () => {
          stats.forEach((stat) => {
            const obj = { value: 0 };
            gsap.to(obj, {
              value: stat.value,
              duration: 2,
              ease: 'power2.out',
              onUpdate: () => {
                setAnimatedValues((prev) => ({
                  ...prev,
                  [stat.id]: Math.floor(obj.value),
                }));
              },
            });
          });
        },
      });
    }
  }, []);

  const formatNumber = (num: number): string => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(0) + 'K';
    }
    return num.toString();
  };

  return (
    <section ref={sectionRef} className="py-16 md:py-24 px-8 bg-gradient-to-b from-muted/20 to-white relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-primary/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-secondary/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
      </div>

      <div className="max-w-container mx-auto relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            const displayValue = animatedValues[stat.id] || 0;
            return (
              <motion.div
                key={stat.id}
                className="flex flex-col items-center text-center gap-4 group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
              >
                <motion.div
                  className="w-20 h-20 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <IconComponent className="text-primary" size={36} strokeWidth={2} />
                </motion.div>
                <div>
                  <motion.div
                    className="text-h2 md:text-[36px] font-bold text-foreground mb-1"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 + 0.3, type: 'spring', stiffness: 200 }}
                  >
                    {formatNumber(displayValue)}
                    {stat.suffix}
                  </motion.div>
                  <div className="text-body text-muted-foreground">{stat.label}</div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
