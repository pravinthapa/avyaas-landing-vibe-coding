import logo from "../../../assets/avyaas.logo.png";

export const FooterLogo = () => {
  return (
    <div className="text-[8.5px] box-border w-[100px]   mb-[13.6px] m md:h-[50px]  md:mb-4">
      <img
        src={logo}
        alt="Footer Logo"
        className=" h-[60px] w-full object-contain filter invert brightness-200"
      />
    </div>
  );
};
