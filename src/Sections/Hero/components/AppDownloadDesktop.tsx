export const AppDownloadDesktop = () => {
  return (
    <div className="fixed text-[8.5px] items-end box-border caret-transparent hidden justify-end w-[144.5px] z-[1] right-[17px] bottom-[17px] md:text-[10px] md:flex md:w-[170px] md:right-5 md:bottom-5">
      <div className="text-[8.5px] backdrop-blur-[4.3px] bg-[linear-gradient(rgba(188,231,255,0.8),rgba(255,255,255,0.8))] box-border caret-transparent min-h-0 text-center border p-[20.4px] rounded-[13.6px] border-solid border-white md:text-[10px] md:min-h-[auto] md:p-6 md:rounded-2xl">
        <h4 className="text-[11.9px] font-bold box-border caret-transparent md:text-sm">
          Scan to Download the App
        </h4>
        <div className="text-[8.5px] box-border caret-transparent my-[10.2px] md:text-[10px] md:my-3">
          <img
            src="https://c.animaapp.com/miy4x760UuEdC1/assets/HIhNw0yuyDjwLMfdZ5yH1737544506.png"
            alt="qr"
            className="text-[8.5px] bg-white box-border caret-transparent max-w-full border border-sky-200 p-[8.5px] rounded-[13.6px] border-solid md:text-[10px] md:p-2.5 md:rounded-2xl"
          />
        </div>
        <div className="text-[8.5px] box-border caret-transparent gap-x-[10.2px] flex justify-center md:text-[10px] md:gap-x-3">
          <a
            href="https://play.google.com/store/apps/details?id=com.prepladder.learningapp"
            className="text-blue-700 text-[8.5px] box-border caret-transparent block min-h-0 md:text-[10px] md:min-h-[auto]"
          >
            <img
              src="https://c.animaapp.com/miy4x760UuEdC1/assets/TmzCALcAotwP2R1domIa1735900285.png"
              alt="img"
              className="text-[8.5px] box-border caret-transparent max-w-full w-[20.4px] md:text-[10px] md:w-6"
            />
          </a>
          <a
            href="https://itunes.apple.com/us/app/prepladder/id1622337839"
            className="text-blue-700 text-[8.5px] box-border caret-transparent block min-h-0 md:text-[10px] md:min-h-[auto]"
          >
            <img
              src="https://c.animaapp.com/miy4x760UuEdC1/assets/2rOTSq5mw54Fb2Kv5RlI1735900319.png"
              alt="img"
              className="text-[8.5px] box-border caret-transparent max-w-full w-[20.4px] md:text-[10px] md:w-6"
            />
          </a>
        </div>
      </div>
    </div>
  );
};
