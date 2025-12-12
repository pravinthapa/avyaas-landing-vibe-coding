export const MobileAppBanner = () => {
  return (
    <div className="fixed text-[8.5px] items-center bg-indigo-50 border-b-slate-700 border-l-slate-700 border-r-slate-700 border-t-sky-100 shadow-[rgba(154,175,203,0.35)_0px_17px_55px_0px] box-border caret-transparent flex w-full z-[100] px-[13.6px] py-[17px] border-t bottom-0 inset-x-0 md:text-[10px] md:hidden md:px-4 md:py-5">
      <button className="absolute text-black text-[13.3333px] font-normal bg-transparent caret-transparent block text-center top-[-15px] w-[28.9px] p-0 right-[5px] md:w-[34px]">
        <img
          src="https://c.animaapp.com/miy4x760UuEdC1/assets/MOnFcjjOC2cXK8GeR5nu1716968616.svg"
          alt="Medical PG Preparation Background"
          className="box-border caret-transparent max-w-full"
        />
      </button>
      <div className="text-[8.5px] box-border caret-transparent basis-[0%] grow min-h-[auto] md:text-[10px] md:min-h-0">
        <h2 className="text-[16.15px] font-bold box-border caret-transparent leading-[22.1px] mb-[4.25px] md:text-[19px] md:leading-[26px] md:mb-[5px]">
          Avyaas for MBBS
        </h2>
        <p className="text-[15.3px] font-normal box-border caret-transparent leading-[20.4px] md:text-lg md:leading-6">
          Avail 24-Hr Free Trial
        </p>
      </div>
      <div className="text-[8.5px] box-border caret-transparent shrink-0 min-h-[auto] pl-[8.5px] md:text-[10px] md:min-h-0 md:pl-2.5">
        <a
          href="#"
          className="text-white text-[13.6px] font-bold bg-sky-500 box-border caret-transparent inline-block text-center pt-[7.65px] pb-[9.35px] px-[17px] rounded-[5.1px] md:text-base md:pt-[9px] md:pb-[11px] md:px-5 md:rounded-md"
        >
          Install App
        </a>
      </div>
    </div>
  );
};
