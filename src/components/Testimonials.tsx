import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  QuoteIcon,
  StarIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    id: 1,
    name: "Priya Sharma",
    role: "Army",
    image: "https://i.pravatar.cc/150?img=5",
    rating: 5,
    text: "EduLearn transformed my preparation journey. The live classes and doubt-clearing sessions were game-changers. The educators are truly exceptional and their teaching methodology is unmatched.",
    exam: "Loksewa",
  },
  {
    id: 2,
    name: "Rahul Verma",
    role: "police",
    image: "https://i.pravatar.cc/150?img=12",
    rating: 5,
    text: "The structured courses and practice tests helped me identify my weak areas. The personalized feedback from educators made all the difference in my preparation strategy.",
    exam: "SEE",
  },
  {
    id: 3,
    name: "Ananya Patel",
    role: "Home Minister",
    image: "https://i.pravatar.cc/150?img=9",
    rating: 5,
    text: "I was struggling with Biology until I joined EduLearn. The visual explanations and interactive sessions made complex topics easy to understand. Highly recommended!",
    exam: "BIT",
  },
  {
    id: 4,
    name: "Arjun Singh",
    role: "Prime minister",
    image: "https://i.pravatar.cc/150?img=13",
    rating: 5,
    text: "The banking exam preparation course is comprehensive and well-structured. Mock tests were exactly like the real exam. Thank you EduLearn for making my dream come true!",
    exam: "Banking",
  },
  {
    id: 5,
    name: "Sneha Reddy",
    role: "Education Minister",
    image: "https://i.pravatar.cc/150?img=10",
    rating: 5,
    text: "The quantitative aptitude and logical reasoning courses were exceptional. The shortcuts and tricks taught by educators saved me precious time during the exam.",
    exam: "Loksewa",
  },
  {
    id: 6,
    name: "Vikram Malhotra",
    role: "Project Manager",
    image: "https://i.pravatar.cc/150?img=14",
    rating: 5,
    text: "Affordable, accessible, and absolutely brilliant! The study material and daily practice questions kept me consistent throughout my preparation journey.",
    exam: "MBBS",
  },
];

const Testimonials = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(3);

  useEffect(() => {
    const updateItemsPerView = () => {
      if (window.innerWidth < 768) {
        setItemsPerView(1);
      } else if (window.innerWidth < 1024) {
        setItemsPerView(2);
      } else {
        setItemsPerView(3);
      }
    };

    updateItemsPerView();
    window.addEventListener("resize", updateItemsPerView);
    return () => window.removeEventListener("resize", updateItemsPerView);
  }, []);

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

  const maxIndex = Math.max(0, testimonials.length - itemsPerView);

  const handlePrevious = () => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => Math.min(maxIndex, prev + 1));
  };

  return (
    <section ref={sectionRef} className=" md:py-24 mx-20 px-8 bg-muted/10">
      <div className="max-w-container mx-auto">
        <div className="text-center mb-12 animate-fade">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center">
              <QuoteIcon
                className="text-secondary"
                size={32}
                strokeWidth={1.5}
              />
            </div>
          </div>
          <h2 className="text-h2 md:text-[40px] font-bold text-foreground mb-4">
            Success Stories from Our Students
          </h2>
          <p className="text-body text-muted-foreground max-w-2xl mx-auto">
            Hear from thousands of students who achieved their dreams with our
            platform
          </p>
        </div>

        <div className="relative animate-fade">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform  duration-500 ease-out"
              style={{
                transform: `translateX(-${
                  currentIndex * (100 / itemsPerView)
                }%)`,
              }}
            >
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="flex-shrink-0 px-3"
                  style={{ width: `${100 / itemsPerView}%` }}
                >
                  <Card className="h-full p-6 bg-card border-border hover:shadow-xl transition-shadow duration-300">
                    <div className="flex flex-col h-full">
                      <div className="flex gap-1 mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <StarIcon
                            key={i}
                            className="text-secondary fill-secondary"
                            size={20}
                          />
                        ))}
                      </div>

                      <div className="flex-grow mb-6">
                        <QuoteIcon
                          className="text-secondary/20 mb-3"
                          size={32}
                          strokeWidth={1.5}
                        />
                        <p className="text-body text-foreground leading-relaxed italic">
                          "{testimonial.text}"
                        </p>
                      </div>

                      <div className="flex items-center gap-4 pt-4 border-t border-border">
                        <img
                          src={testimonial.image}
                          alt={testimonial.name}
                          className="w-14 h-14 rounded-full object-cover border-2 border-secondary/20"
                        />
                        <div className="flex-grow">
                          <h4 className="text-h5 font-semibold text-foreground">
                            {testimonial.name}
                          </h4>
                          <p className="text-caption text-muted-foreground">
                            {testimonial.role}
                          </p>
                        </div>
                        <div className="px-3 py-1 bg-secondary/10 rounded-full">
                          <span className="text-caption font-medium text-secondary">
                            {testimonial.exam}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Card>
                </div>
              ))}
            </div>
          </div>

          {testimonials.length > itemsPerView && (
            <>
              <Button
                onClick={handlePrevious}
                disabled={currentIndex === 0}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 cursor-pointer md:-translate-x-12 w-12 h-12 rounded-full border-2 border-border hover:bg-secondary hover:border-secondary hover:text-white disabled:opacity-30 disabled:cursor-not-allowed shadow-lg"
                size="icon"
              >
                <ChevronLeftIcon size={24} />
              </Button>

              <Button
                onClick={handleNext}
                disabled={currentIndex >= maxIndex}
                className="absolute right-0 top-1/2 -translate-y-1/2 cursor-pointer translate-x-4 md:translate-x-12 w-12 h-12 rounded-full  border-2 border-border hover:bg-secondary hover:border-secondary hover:text-white disabled:opacity-30 disabled:cursor-not-allowed shadow-lg"
                size="icon"
              >
                <ChevronRightIcon size={24} />
              </Button>
            </>
          )}
        </div>

        {testimonials.length > itemsPerView && (
          <div className="flex justify-center gap-2 mt-8 animate-fade">
            {[...Array(maxIndex + 1)].map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  currentIndex === index
                    ? "bg-secondary w-8"
                    : "bg-border hover:bg-secondary/50"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        )}

      
      </div>
    </section>
  );
};

export default Testimonials;
