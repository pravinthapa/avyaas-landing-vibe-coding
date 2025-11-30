import { useEffect, useRef } from 'react';
import { Button } from '../components/ui/button';
import { BookOpen, Users, Award, TrendingUp, Play, Star } from 'lucide-react';
import Hero from '@/components/Hero';
import GoalSelection from '@/components/GoalSelection';
import FeatureHighlights from '@/components/FeatureHighlights';
import ScrollReveal from '@/components/ScrollReveal';
import StatsSection from '@/components/StatsSection';
import AppDownload from '@/components/AppDownload';
import PhysicalCentres from '@/components/PhysicalCentres';
import JoinCTA from '@/components/JoinCTA';
import Testimonials from '@/components/Testimonials';

const Home = () => {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in');
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('.fade-in-section').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // const categories = [
  //   { name: 'Programming', courses: 150, icon: '💻' },
  //   { name: 'Business', courses: 120, icon: '💼' },
  //   { name: 'Design', courses: 90, icon: '🎨' },
  //   { name: 'Marketing', courses: 80, icon: '📊' },
  //   { name: 'Photography', courses: 60, icon: '📷' },
  //   { name: 'Music', courses: 45, icon: '🎵' },
  // ];

  // const courses = [
  //   {
  //     title: 'Complete Web Development Bootcamp',
  //     instructor: 'Dr. Angela Yu',
  //     rating: 4.8,
  //     students: 45000,
  //     price: 499,
  //     image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=250&fit=crop',
  //   },
    // {
  //     title: 'Machine Learning A-Z',
  //     instructor: 'Kirill Eremenko',
  //     rating: 4.9,
  //     students: 38000,
  //     price: 599,
  //     image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400&h=250&fit=crop',
  //   },
  //   {
  //     title: 'Digital Marketing Masterclass',
  //     instructor: 'Phil Ebiner',
  //     rating: 4.7,
  //     students: 32000,
  //     price: 399,
  //     image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop',
  //   },
  //   {
  //     title: 'UI/UX Design Fundamentals',
  //     instructor: 'Daniel Walter Scott',
  //     rating: 4.8,
  //     students: 28000,
  //     price: 449,
  //     image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=250&fit=crop',
  //   },
  // ];

  // const stats = [
  //   { icon: Users, value: '50K+', label: 'Active Students' },
  //   { icon: BookOpen, value: '500+', label: 'Online Courses' },
  //   { icon: Award, value: '100+', label: 'Expert Instructors' },
  //   { icon: TrendingUp, value: '95%', label: 'Success Rate' },
  // ];

  return (
    <div className="">
      <section ref={heroRef} className=" via-white to-blue-50 ">
       
        <Hero/>
      </section>

      <section className=" bg-white">
        
        <GoalSelection/>
      </section>

      <section className=" bg-gray-50">
       
        <FeatureHighlights/>
      </section>
        <section className=" bg-gray-50">
       
        <Testimonials/>
      </section>

      <section className=" bg-white">
       
        <StatsSection/>
      </section>

      <section className=" text-white">
       
        <AppDownload/>
      </section>
       <section className=" text-white">
       
        <PhysicalCentres/>
      </section>
       <section className=" text-white">
       
        <JoinCTA/>
      </section>
    </div>
  );
};

export default Home;
