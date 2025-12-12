import { DesktopMenu } from "./DesktopMenu";
import { MobileMenuButton } from "./MobileMenuButton";
// import { NavbarDropdown } from "./NavbarDropdown";
import { NavbarLogo } from "./NavbarLogo";

export const Navbar = () => {
  return (
    <nav className="relative text-[8.5px] box-border caret-transparent max-w-[994.5px] w-[90%] mx-auto md:text-[10px] md:max-w-[1170px]">
      <div className="text-[8.5px] items-center box-border caret-transparent flex justify-between md:text-[10px]">
        <div className="text-[8.5px] items-center box-border caret-transparent flex w-full md:text-[10px] md:w-auto">
          <MobileMenuButton />
          <NavbarLogo />
          <div className="text-[8.5px] items-center box-border caret-transparent flex ml-auto md:text-[10px]">
            {/* <NavbarDropdown /> */}
          </div>
        </div>
        <DesktopMenu />
      </div>
    </nav>
  );
};
