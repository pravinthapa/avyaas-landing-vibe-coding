export type FeatureCardProps = {
  title: string;
  description: string;
  videoSrc: string;
  videoPoster: string;
  layout: string;
};

export const FeatureCard = (props: FeatureCardProps) => {
  return (
    <div className="text-[8.5px] items-center backdrop-blur-[20px] bg-stone-50/40 shadow-[rgb(255,255,255)_0px_0px_32px_8px_inset] box-border caret-transparent gap-x-[25.5px] flex flex-wrap gap-y-[25.5px] border border-gray-200 px-4 py-6 rounded-3xl border-solid md:text-[10px] md:gap-x-[60px] md:gap-y-[60px] md:p-10 md:rounded-[30px]">
      <div
        className={`text-[8.5px] box-border caret-transparent w-full md:text-[10px] md:w-[calc(50%_-_30px)] ${props.layout}`}
      >
        <div className="text-2xl font-bold box-border caret-transparent mb-[8.5px] md:text-[32px] md:mb-2.5">
          {props.title}
        </div>
        <div className="text-base box-border caret-transparent leading-[22.4px] md:text-lg md:leading-[25.2px]">
          {props.description}
        </div>
      </div>
      <div className="text-[8.5px] box-border caret-transparent w-full md:text-[10px] md:w-[calc(50%_-_30px)] bg-teal-100 p-2.5 rounded-[27.2px] md:p-4 md:rounded-[32px]">
        <video
          autoPlay
          loop
          muted
          playsInline
          poster={props.videoPoster}
          className="text-[8.5px] box-border caret-transparent w-full rounded-[17px] md:text-[10px] md:rounded-[20px]"
        >
          <source
            src={props.videoSrc}
            type="video/mp4"
            className="text-black text-base font-normal box-border caret-transparent"
          />
        </video>
      </div>
    </div>
  );
};
