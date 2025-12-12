import { FooterLogo } from "./FooterLogo";
import { SocialLinks } from "./SocialLinks";

export const FooterBrand = () => {
  return (
    <div className="text-[8.5px] box-border caret-transparent basis-[0%] grow  md:text-[10px]  md:min-w-[300px] md:pl-0 md:pr-[50px]">
      <FooterLogo />

      <p className="text-white text-lg  leading-[22.4px] opacity-60">
        Avyaas is a modern Learning Management System (LMS) designed to help
        academic institutions deliver their core business operations seamlessly
        through technology.{" "}
      </p>

      <ul className="flex flex-wrap ml-[-6.8px] mr-[-6.8px] my-[17px] pl-0 md:-mx-2 md:my-5">
        <li className="list-none max-w-[91.8px] w-6/12 mx-[6.8px] my-[4.25px] md:max-w-[108px] md:mx-2 md:my-[5px]">
          <a
            href="https://play.google.com/store/apps/details?id=yourapp"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block h-[34px] w-[93.5px] md:h-10 md:w-[110px]"
          >
            <img
              src="https://c.animaapp.com/miy4x760UuEdC1/assets/8zMKe2Fq0NSMm9pmKP281667196943.png"
              alt="Google Play Store"
              className="max-w-full object-contain"
            />
          </a>
        </li>

        <li className="list-none max-w-[91.8px] w-6/12 mx-[6.8px] my-[4.25px] md:max-w-[108px] md:mx-2 md:my-[5px]">
          <a
            href="https://apps.apple.com/app/id123456789"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block h-[34px] w-[93.5px] md:h-10 md:w-[110px]"
          >
            <img
              src="https://c.animaapp.com/miy4x760UuEdC1/assets/iIsvFCMxy7oVkICOgFyC1667196959.png"
              alt="App Store"
              className="max-w-full object-contain"
            />
          </a>
        </li>
      </ul>

      <div className="mt-auto">
        <SocialLinks />
      </div>
    </div>
  );
};
