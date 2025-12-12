import { BlogCard } from "@/Sections/BlogPreview/components/BlogCard";
import { Footer } from "@/Sections/Footer";
import { Header } from "@/Sections/Header";


export const BlogPage = () => {
  const blogPosts = [
    {
      imageUrl: "https://c.animaapp.com/miy4x760UuEdC1/assets/83HxsHO7ClyfrBFuNb121739181057.svg",
      category: "Study Tips",
      title: "10 Effective Study Techniques for NEET PG Success",
      excerpt: "Discover proven study methods that top rankers use to ace their NEET PG exams.",
      date: "Jan 15, 2025",
      readTime: "5 min read"
    },
    {
      imageUrl: "https://c.animaapp.com/miy4x760UuEdC1/assets/w2iJBk6LJUbKe7hIHNPT1739260133.svg",
      category: "Exam Strategy",
      title: "How to Master Time Management During NEET PG",
      excerpt: "Learn essential time management strategies to maximize your exam performance.",
      date: "Jan 12, 2025",
      readTime: "7 min read"
    },
    {
      imageUrl: "https://c.animaapp.com/miy4x760UuEdC1/assets/4wWUPWWRgwnABRCNcSKi1739260175.svg",
      category: "Preparation",
      title: "Complete Guide to NEET PG Syllabus 2026",
      excerpt: "A comprehensive breakdown of the NEET PG syllabus with preparation tips.",
      date: "Jan 10, 2025",
      readTime: "10 min read"
    },
    {
      imageUrl: "https://c.animaapp.com/miy4x760UuEdC1/assets/BoRjf5LwKO0XGr7Vpc8y1739260227.svg",
      category: "MCQ Practice",
      title: "Top 50 High-Yield MCQs for NEET PG 2026",
      excerpt: "Practice these carefully selected MCQs to boost your exam preparation.",
      date: "Jan 8, 2025",
      readTime: "15 min read"
    },
    {
      imageUrl: "https://c.animaapp.com/miy4x760UuEdC1/assets/ei0k0vQysT4Ulz9zpaxl1739260251.svg",
      category: "Clinical Skills",
      title: "Mastering Image-Based Questions in NEET PG",
      excerpt: "Expert tips on how to approach and solve IBQs effectively.",
      date: "Jan 5, 2025",
      readTime: "8 min read"
    },
    {
      imageUrl: "https://c.animaapp.com/miy4x760UuEdC1/assets/3f3aSUansjhn6hqESgao1739260191.svg",
      category: "Revision",
      title: "Last Month Revision Strategy for NEET PG",
      excerpt: "A detailed plan to revise the entire syllabus in the final month.",
      date: "Jan 3, 2025",
      readTime: "12 min read"
    },
    {
      imageUrl: "https://c.animaapp.com/miy4x760UuEdC1/assets/83HxsHO7ClyfrBFuNb121739181057.svg",
      category: "Mental Health",
      title: "Managing Exam Stress: A Guide for Medical Students",
      excerpt: "Practical techniques to stay calm and focused during preparation.",
      date: "Dec 30, 2024",
      readTime: "6 min read"
    },
    {
      imageUrl: "https://c.animaapp.com/miy4x760UuEdC1/assets/w2iJBk6LJUbKe7hIHNPT1739260133.svg",
      category: "Subject Focus",
      title: "Anatomy Made Easy: Visual Learning Techniques",
      excerpt: "Learn how to use visual aids and mnemonics to master anatomy.",
      date: "Dec 28, 2024",
      readTime: "9 min read"
    },
    {
      imageUrl: "https://c.animaapp.com/miy4x760UuEdC1/assets/4wWUPWWRgwnABRCNcSKi1739260175.svg",
      category: "Success Stories",
      title: "From Rank 500 to Rank 5: A Success Story",
      excerpt: "How one student transformed their preparation and achieved a top rank.",
      date: "Dec 25, 2024",
      readTime: "11 min read"
    }
  ];

  return (
    <div className="relative text-slate-700 text-[8.5px] not-italic normal-nums font-medium accent-auto box-border caret-transparent tracking-[normal] leading-[normal] list-outside list-disc overscroll-x-none overscroll-y-none pointer-events-auto scroll-smooth text-start indent-[0px] normal-case visible border-separate font-averta md:text-[10px]">
      <Header />
      <div className="relative text-[8.5px] bg-gradient-to-b from-sky-50 to-white box-border caret-transparent py-[51px] md:text-[10px] md:py-[70px]">
        <div className="relative text-[8.5px] box-border caret-transparent max-w-[994.5px] w-[90%] mx-auto md:text-[10px] md:max-w-[1170px]">
          <div className="text-center mb-[30px] md:mb-[50px]">
            <h1 className="text-3xl font-bold box-border caret-transparent mb-4 md:text-5xl">
              Our Blog
            </h1>
            <p className="text-sm text-gray-600 md:text-lg">
              Expert insights, study tips, and success stories to guide your NEET PG journey
            </p>
          </div>
          <div className="text-[8.5px] box-border caret-transparent gap-x-[17px] flex flex-wrap gap-y-[17px] md:text-[10px] md:gap-x-5 md:gap-y-5">
            {blogPosts.map((post, index) => (
              <BlogCard key={index} {...post} />
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};
