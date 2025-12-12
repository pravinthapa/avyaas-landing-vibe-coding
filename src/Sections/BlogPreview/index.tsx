import { Link } from "react-router-dom";
import { BlogCard } from "./components/BlogCard";
import { HiOutlineArrowSmRight } from "react-icons/hi";

export const BlogPreview = () => {
  return (
    <div className="relative text-[8.5px] bg-white box-border caret-transparent py-[51px] md:text-[10px] md:py-[70px]">
      <div className="relative text-[8.5px] box-border caret-transparent max-w-[994.5px] w-[90%] mx-auto md:text-[10px] md:max-w-[1170px]">
        <div className="flex justify-between items-center mb-[30px] md:mb-[50px]">
          <h2 className="text-2xl font-bold box-border caret-transparent md:text-[40px]">
            Latest from Our Blog
          </h2>
          <Link
            to="/blog"
            className="text-sky-500 text-sm font-semibold flex  items-center gap-2 hover:text-sky-600 md:text-base"
          >
            View All  <HiOutlineArrowSmRight/>
          </Link>
        </div>
        <div className="text-[8.5px] box-border caret-transparent gap-x-[17px] flex flex-wrap gap-y-[17px] md:text-[10px] md:gap-x-5 md:gap-y-5">
          <BlogCard
            imageUrl="https://c.animaapp.com/miy4x760UuEdC1/assets/83HxsHO7ClyfrBFuNb121739181057.svg"
            category="Study Tips"
            title="10 Effective Study Techniques for NEET PG Success"
            excerpt="Discover proven study methods that top rankers use to ace their NEET PG exams."
            date="Jan 15, 2025"
            readTime="5 min read"
          />
          <BlogCard
            imageUrl="https://c.animaapp.com/miy4x760UuEdC1/assets/w2iJBk6LJUbKe7hIHNPT1739260133.svg"
            category="Exam Strategy"
            title="How to Master Time Management During NEET PG"
            excerpt="Learn essential time management strategies to maximize your exam performance."
            date="Jan 12, 2025"
            readTime="7 min read"
          />
          <BlogCard
            imageUrl="https://c.animaapp.com/miy4x760UuEdC1/assets/4wWUPWWRgwnABRCNcSKi1739260175.svg"
            category="Preparation"
            title="Complete Guide to NEET PG Syllabus 2026"
            excerpt="A comprehensive breakdown of the NEET PG syllabus with preparation tips."
            date="Jan 10, 2025"
            readTime="10 min read"
          />
        </div>
      </div>
    </div>
  );
};
