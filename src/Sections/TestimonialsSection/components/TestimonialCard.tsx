export type TestimonialCardProps = {
  videoThumbnailUrl: string;
  videoThumbnailAlt: string;
  playIconUrl: string;
  doctorImageUrl: string;
  doctorName: string;
  testimonialText: string;
  rank: string;
  exam: string;
};

export const TestimonialCard = (props: TestimonialCardProps) => {
  return (
    <div className="text-[8.5px] box-border caret-transparent w-full md:text-[10px]">
      <div className="text-[8.5px] box-border caret-transparent h-full md:text-[10px]">
        <div className="text-[8.5px] box-border caret-transparent h-full px-0 md:text-[10px] md:pl-10 md:pr-[15px]">
          <div className="text-[8.5px] bg-white box-border caret-transparent flex flex-col h-full text-center border-gray-200 p-[27.2px] rounded-[17px] border-2 border-solid md:text-[10px] md:p-8 md:rounded-[20px]">
            <div className="text-[8.5px] box-border caret-transparent md:text-[10px]">
              <div className="text-[8.5px] items-center box-border caret-transparent flex flex-wrap ml-[-12.75px] mr-[-12.75px] md:text-[10px] md:ml-[-15px] md:mr-[-15px]">
                <div className="text-[8.5px] box-border caret-transparent float-left w-full px-[12.75px] md:text-[10px] md:w-6/12 md:px-[15px]">
                  <div className="text-[8.5px] box-border caret-transparent overflow-hidden rounded-[17px] md:text-[10px] md:rounded-[20px]">
                    <div className="relative text-[8.5px] box-border caret-transparent top-[56%] md:text-[10px]">
                      <div className="relative text-[8.5px] box-border caret-transparent md:text-[10px]">
                        <img
                          alt={props.videoThumbnailAlt}
                          src={props.videoThumbnailUrl}
                          className="text-[8.5px] box-border caret-transparent max-w-full object-cover w-full rounded-[17px] md:text-[10px] md:rounded-[20px]"
                        />
                        <div className="absolute text-[8.5px] box-border caret-transparent translate-x-[-50.0%] translate-y-[-50.0%] left-2/4 top-2/4 md:text-[10px]">
                          <img
                            alt="image"
                            src={props.playIconUrl}
                            className="text-[8.5px] box-border caret-transparent max-w-full object-cover w-[102px] rounded-[17px] md:text-[10px] md:w-[120px] md:rounded-[20px]"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="text-[8.5px] items-center box-border caret-transparent flex flex-col float-left justify-center w-full pt-5 px-0 md:text-[10px] md:w-6/12 md:pt-0 md:px-[15px]">
                  <img
                    alt={props.doctorName}
                    src={props.doctorImageUrl}
                    className="text-[8.5px] box-border caret-transparent max-w-full w-[39.1px] mb-[25.5px] md:text-[10px] md:w-[46px] md:mb-[30px]"
                  />
                  <div className="text-sm font-normal box-border caret-transparent leading-[19.6px] max-w-[340px] md:text-xl md:leading-7 md:max-w-[400px]">
                    {props.testimonialText}
                  </div>
                  <div className="text-[13.6px] font-bold box-border caret-transparent leading-[21.76px] mt-[42.5px] md:text-base md:leading-[25.6px] md:mt-[50px]">
                    {props.doctorName}
                    <span className="text-gray-400 text-[11.9px] font-semibold box-border caret-transparent block leading-[17px] md:text-sm">
                      {props.rank} | {props.exam}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
