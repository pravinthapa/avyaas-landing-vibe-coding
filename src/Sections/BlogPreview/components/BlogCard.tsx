import { Link } from "react-router-dom";

export type BlogCardProps = {
  imageUrl: string;
  category: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
};

export const BlogCard = (props: BlogCardProps) => {
  return (
    <Link
      to="/blog"
      className="text-[8.5px] bg-white box-border caret-transparent w-full border border-gray-200 rounded-[13.6px] overflow-hidden  md:text-[10px] md:w-[calc(33.33%_-_20px)] md:rounded-2xl"
    >
      <div className="aspect-video bg-gradient-to-br from-sky-100 to-sky-200 flex items-center justify-center">
        <img
          alt={props.title}
          src={props.imageUrl}
          className="w-20 h-20 md:w-24 md:h-24"
        />
      </div>
      <div className="p-[17px] md:p-5">
        <div className="text-sky-500 text-xs font-semibold uppercase mb-2 md:text-sm">
          {props.category}
        </div>
        <h3 className="text-lg font-bold mb-2 line-clamp-2 md:text-xl">
          {props.title}
        </h3>
        <p className="text-sm text-gray-600 mb-4 line-clamp-2 md:text-base">
          {props.excerpt}
        </p>
        <div className="flex justify-between items-center text-xs text-gray-500 md:text-sm">
          <span>{props.date}</span>
          <span>{props.readTime}</span>
        </div>
      </div>
    </Link>
  );
};
