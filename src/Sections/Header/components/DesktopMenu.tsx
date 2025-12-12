import { Link } from "react-router-dom";

export const DesktopMenu = () => {
  return (
    <div className="text-[8.5px] box-border caret-transparent md:text-[10px]">
      <div className="text-[8.5px] box-border caret-transparent hidden md:text-[10px] md:block">
        <ul className="text-[8.5px] font-semibold items-center box-border caret-transparent flex justify-end pl-0 md:text-[10px]">
          <li className="text-[11.9px] box-border caret-transparent leading-[16.66px] list-none min-h-0 md:text-sm md:leading-[19.6px] md:min-h-[auto]">
            <div className="relative text-[11.9px] box-border caret-transparent leading-[16.66px] md:text-sm md:leading-[19.6px] hover:border-b"></div>
          </li>
          <li className="text-[11.9px] items-center box-border caret-transparent flex leading-[16.66px] list-none min-h-0 ml-4 md:text-sm md:leading-[19.6px] md:min-h-[auto] md:ml-[30px]">
            <Link
              to="/faculty"
              className="relative text-[12.75px] border-l-slate-700 border-r-slate-700 border-t-slate-700 box-border caret-transparent flex leading-[17.85px] min-h-0 z-[1] border-b-transparent border-b md:text-[15px] md:leading-[21px] md:min-h-[auto] hover:border-b-slate-700"
            >
              Faculty
            </Link>
          </li>
          <li className="text-[11.9px] items-center box-border caret-transparent flex leading-[16.66px] list-none min-h-0 ml-4 md:text-sm md:leading-[19.6px] md:min-h-[auto] md:ml-[30px]">
            <Link
              to="/blog"
              className="relative text-[12.75px] border-l-slate-700 border-r-slate-700 border-t-slate-700 box-border caret-transparent flex leading-[17.85px] min-h-0 z-[1] border-b-transparent border-b md:text-[15px] md:leading-[21px] md:min-h-[auto] hover:border-b-slate-700"
            >
              Blog
            </Link>
          </li>
          <li className="text-[11.9px] items-center box-border caret-transparent flex leading-[16.66px] list-none min-h-0 ml-4 md:text-sm md:leading-[19.6px] md:min-h-[auto] md:ml-[30px]">
            <Link
              to="/plans"
              className="relative text-[12.75px] border-l-slate-700 border-r-slate-700 border-t-slate-700 box-border caret-transparent flex leading-[17.85px] min-h-0 z-[1] border-b-transparent border-b md:text-[15px] md:leading-[21px] md:min-h-[auto] hover:border-b-slate-700"
            >
              Plans
            </Link>
          </li>
          <li className="text-[11.9px] items-center box-border caret-transparent flex leading-[16.66px] list-none min-h-0 ml-4 md:text-sm md:leading-[19.6px] md:min-h-[auto] md:ml-[30px]">
            <Link
              to="/contact"
              className="relative text-[12.75px] border-l-slate-700 border-r-slate-700 border-t-slate-700 box-border caret-transparent flex leading-[17.85px] min-h-0 z-[1] border-b-transparent border-b md:text-[15px] md:leading-[21px] md:min-h-[auto] hover:border-b-slate-700"
            >
              Contact
            </Link>
          </li>
          <li className="text-[11.9px] box-border caret-transparent leading-[16.66px] list-none min-h-0 ml-4 md:text-sm md:leading-[19.6px] md:min-h-[auto] md:ml-[30px]">
            <Link
              to="/login"
              className="relative text-[12.75px] border-l-slate-700 border-r-slate-700 border-t-slate-700 box-border caret-transparent flex leading-[17.85px] min-h-0 z-[1] border-b-transparent border-b md:text-[15px] md:leading-[21px] md:min-h-[auto] hover:border-b-slate-700 mr-4"
            >
              Login
            </Link>
          </li>
          <li className="text-[11.9px] box-border caret-transparent leading-[16.66px] list-none min-h-0 md:text-sm md:leading-[19.6px] md:min-h-[auto]">
            <Link
              to="/signup"
              className="relative text-white text-[12.75px] bg-slate-700 box-border caret-transparent flex justify-center leading-[17.85px] min-w-[81.6px] text-center z-[1] px-[16.15px] py-[9.35px] rounded-lg border-t-white border-b-transparent border-x-white border-b md:text-[15px] md:leading-[21px] md:min-w-24 md:px-[19px] md:py-[11px] hover:bg-slate-800"
            >
              Signup
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
};
