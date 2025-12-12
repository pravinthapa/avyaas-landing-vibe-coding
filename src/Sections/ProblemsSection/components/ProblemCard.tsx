export type ProblemCardProps = {
  imageUrl: string;
  imageAlt: string;
  title: string;
  description: string;
};

export const ProblemCard = (props: ProblemCardProps) => {
  return (
    <div className="text-[8.5px] bg-white box-border caret-transparent w-full px-[17px] py-[25.5px] rounded-[13.6px] md:text-[10px] md:w-[calc(33.33%_-_20px)] md:px-5 md:py-[30px] md:rounded-2xl">
      <div className="text-[8.5px] box-border caret-transparent flex flex-wrap md:text-[10px]">
        <div className="text-[8.5px] box-border caret-transparent md:text-[10px]">
          <img
            alt={props.imageAlt}
            src={props.imageUrl}
            className="text-[8.5px] box-border caret-transparent max-w-full w-[40.8px] mb-[17px] md:text-[10px] md:w-12 md:mb-5"
          />
          <div className="text-[8.5px] box-border caret-transparent md:text-[10px]">
            <div className="text-xl font-semibold box-border caret-transparent mb-[8.5px] md:mb-2.5">
              {props.title}
            </div>
            <ul className="text-[13.6px] font-normal box-border caret-transparent pl-0 md:text-base">
              {props.description}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
