import { DesktopFooterLinks } from "./DesktopFooterLinks";
import { MobileCopyright } from "./MobileCopyright";


export const FooterBottom = () => {
  return (
    <div className="text-[8.5px] border-b-slate-700 border-l-slate-700 border-r-slate-700 box-border caret-transparent text-center mt-[34px] pt-[34px] border-t-white/10 border-t md:text-[10px] md:text-start md:mt-10 md:pt-10">
      <MobileCopyright />
      <DesktopFooterLinks />
    </div>
  );
};
