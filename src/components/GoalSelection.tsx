import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { SearchIcon, GraduationCapIcon, BriefcaseIcon, BookOpenIcon, AwardIcon, TrendingUpIcon, UsersIcon, TargetIcon, GlobeIcon } from 'lucide-react';
import { Input } from './ui/input';
import { Card } from './ui/card';
import { Button } from './ui/button';

gsap.registerPlugin(ScrollTrigger);

const goals = [
  { id: 1, name: 'UPSC CSE', icon: AwardIcon, description: 'Civil Services Exam' },
  { id: 2, name: 'JEE', icon: GraduationCapIcon, description: 'Engineering Entrance' },
  { id: 3, name: 'NEET', icon: BookOpenIcon, description: 'Medical Entrance' },
  { id: 4, name: 'Banking', icon: BriefcaseIcon, description: 'Bank Exams' },
  { id: 5, name: 'SSC', icon: TargetIcon, description: 'Staff Selection' },
  { id: 6, name: 'CAT', icon: TrendingUpIcon, description: 'MBA Entrance' },
  { id: 7, name: 'GATE', icon: UsersIcon, description: 'Graduate Aptitude' },
  { id: 8, name: 'IELTS', icon: GlobeIcon, description: 'English Proficiency' },
];

const GoalSelection = () => {
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (cardsRef.current) {
      const cards = cardsRef.current.querySelectorAll('.goal-card');
      gsap.fromTo(
        cards,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: cardsRef.current,
            start: 'top 80%',
          },
        }
      );
    }
  }, []);

  return (
    <section id="goals" className=" md:py-20 mx-20 from-white to-muted/30 relative overflow-hidden">
      <div className="absolute top-20 right-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
      <div className="max-w-container mx-auto">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block bg-primary/10 text-primary px-6 py-2 rounded-full text-[14px] font-semibold mb-6">
              POPULAR GOALS
            </span>
            <h2 className="text-[48px] md:text-[56px] font-bold text-foreground mb-6">
              What do you want to learn?
            </h2>
            <p className="text-[18px] text-muted-foreground max-w-2xl mx-auto">
              Choose your goal and start your learning journey with expert educators
            </p>
          </motion.div>
        </div>

        <div className="max-w-3xl mx-auto mb-16">
          <div className="relative">
            <SearchIcon className="absolute left-6 top-1/2 -translate-y-1/2 text-muted-foreground" size={24} strokeWidth={2} />
            <Input
              type="text"
              placeholder="Search for your goal or exam (e.g., UPSC, JEE, NEET)"
              className="pl-16 pr-6 py-7 text-[16px] border-2 border-border hover:border-primary focus:border-primary rounded-2xl w-full shadow-lg transition-all"
            />
          </div>
        </div>

        <div ref={cardsRef} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-12">
          {goals.map((goal) => {
            const IconComponent = goal.icon;
            return (
              <Card
                key={goal.id}
                className="goal-card p-8 cursor-pointer transition-all duration-500 hover-lift bg-card text-card-foreground border-2 border-border hover:border-primary rounded-2xl group relative overflow-hidden"
              >
                <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="flex flex-col items-center text-center gap-4 relative z-10">
                  <motion.div
                    className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-all"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    <IconComponent className="text-primary group-hover:text-white transition-colors" size={36} strokeWidth={2} />
                  </motion.div>
                  <div>
                    <h3 className="text-[20px] font-bold text-foreground mb-2 group-hover:text-primary transition-colors">{goal.name}</h3>
                    <p className="text-[14px] text-muted-foreground">{goal.description}</p>
                  </div>
                </div>

                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-primary/10 to-transparent" />
              </Card>
            );
          })}
        </div>

        <div className="text-center">
          <Button size="lg" className="bg-secondary text-white hover:bg-secondary/90 px-10 py-7 h-auto text-[18px] rounded-xl shadow-lg hover:shadow-xl transition-all hover:scale-105">
            View All 200+ Goals
          </Button>
        </div>
      </div>
    </section>
  );
};

export default GoalSelection;
