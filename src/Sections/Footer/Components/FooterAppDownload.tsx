export const FooterAppDownload = () => {
  return (
    <div className="text-[8.5px] border-b-slate-700 border-l-slate-700 border-r-slate-700 box-border caret-transparent basis-[0%] grow max-w-full w-full my-[17px] pt-[34px] px-[12.75px] border-l-0 border-t-white/20 border-t md:text-[10px] md:border-t-slate-700 md:basis-auto md:grow-0 md:max-w-none md:w-auto md:mt-0 md:mb-5 md:pl-[50px] md:pr-0 md:pt-0 md:border-l-white/20 md:border-t-0 md:border-l">
      <div className="text-white text-[11.9px] font-semibold flex leading-[13.6px] uppercase mb-[8.5px] md:text-sm md:leading-4 md:mb-5">
        Download the app
        <div className="h-[25.5px] w-[25.5px] md:h-[30px] md:w-[30px]">
          <img
            src="https://c.animaapp.com/miy4x760UuEdC1/assets/a2p9nLXnKsi2DDDl2eSD1659502932.svg"
            alt="img"
            className="mt-[-8.5px] max-w-full object-contain ml-[8.5px] md:ml-2.5 md:-mt-2.5"
          />
        </div>
      </div>

      <p className="text-white text-sm opacity-60 leading-[22.4px]">
        Enter your phone number to get the download link of our mobile app.
      </p>

      <form className="text-[8.5px] md:text-[10px]">
        <div className="flex w-full">
          <div className="relative w-full mx-auto my-[17px] md:my-5">
            <div className="flex w-full border border-slate-200 p-[13.6px] rounded-lg md:p-4">
              <div className="text-[11.9px] font-semibold flex items-center shrink-0 md:text-sm">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/9/9b/Flag_of_Nepal.svg"
                  alt="Nepal Flag"
                  className="max-w-[17px] w-[21.25px] mr-[2.55px] pr-[4.25px] md:max-w-5 md:w-[25px] md:mr-[3px] md:pr-[5px]"
                />

                <span className="text-white">+977</span>

                <img
                  src="https://c.animaapp.com/miy4x760UuEdC1/assets/iIIogvP6IqhIeimkMrzK1655805750.svg"
                  alt="icon"
                  className="brightness-[100] max-w-[14.45px] ml-[5.1px] mr-[2.55px] md:max-w-[17px] md:ml-1.5 md:mr-[3px]"
                />
              </div>

              <div className="grow ml-[13.6px] pl-[10.2px] md:ml-4 md:pl-3">
                <input
                  type="text"
                  name="phone"
                  placeholder="Enter phone number"
                  className="text-white text-[11.9px] font-semibold h-full w-full md:text-sm
                             bg-transparent border-none 
                             outline-none focus:outline-none focus:ring-0 focus:ring-offset-0
                             caret-white"
                />
              </div>
            </div>
          </div>
        </div>

        <input
          type="submit"
          value="Send link"
          className="text-base font-bold h-12 w-full mt-[15px] p-[5px] rounded-lg bg-sky-500 text-white cursor-pointer hover:bg-sky-600 transition-colors"
        />
      </form>
    </div>
  );
};
