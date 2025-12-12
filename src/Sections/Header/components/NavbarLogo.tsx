import { Link } from "react-router-dom";
import logo from "../../../assets/avyaas.logo.png"; // <-- replace with your path

export const NavbarLogo = () => {
  return (
    <div className="static text-[8.5px] items-center box-border caret-transparent flex min-h-[29.75px] w-auto py-[17px] md:relative md:text-[10px] md:min-h-[auto] md:w-40 md:py-5">
      <Link
        to="/"
        aria-label="logo"
        className="absolute text-[8.5px] box-border caret-transparent block z-[4] md:text-[10px]"
      >
        <div className="box-border caret-transparent">
          
          {/* Desktop Logo */}
          <div className="hidden md:block">
            <img
              src={logo}
              alt="Logo"
              className="w-32 h-auto object-contain" // adjust size as needed
            />
          </div>

          {/* Mobile Logo */}
          <div className="block md:hidden">
            <img
              src={logo}
              alt="Logo"
              className="w-24 h-auto object-contain" // adjust size as needed
            />
          </div>

        </div>
      </Link>
    </div>
  );
};
