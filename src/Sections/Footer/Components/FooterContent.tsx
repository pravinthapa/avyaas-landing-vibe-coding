import { FooterAppDownload } from "./FooterAppDownload";
import { FooterBrand } from "./FooterBrand";
import { FooterColumn } from "./FooterColumn";


export const FooterContent = () => {
  return (
    <div className="text-[8.5px] box-border caret-transparent flex flex-col justify-between ml-[-12.75px] mr-[-12.75px] md:text-[10px] md:flex-row md:mx-0">
      <FooterBrand />
      <FooterColumn
        title="POPULAR GOALS"
        links={[
          { href: "#", text: "FMGE" },
          { href: "#", text: "SS Medicine" },
          { href: "#", text: "SS Surgery" },
          
        ]}
        columnVariant="min-w-[127.5px] order-1 mt-[25.5px]"
        listItemVariant="text-[8.5px] box-border caret-transparent list-none max-w-[50%] min-h-[auto] min-w-[50%] mb-[17px] px-[8.5px] md:text-[10px] md:max-w-none md:min-h-0 md:min-w-0 md:mb-5 md:px-5"
      />
      <FooterColumn
        title="Help & Support"
        links={[
          { href: "/contact", text: "Contact us" },
          { href: "#", text: "FAQs" },
          { href: "#", text: "Grievance Redressal" },
        ]}
        columnVariant="min-w-[127.5px] order-1 mt-[25.5px] md:min-w-[150px]"
        listItemVariant="text-[8.5px] box-border caret-transparent list-none max-w-[50%] min-h-[auto] min-w-[50%] mb-[17px] px-[8.5px] md:text-[10px] md:max-w-none md:min-h-0 md:min-w-0 md:mb-5 md:px-5"
      />
      <FooterColumn
        title="OTHER LINKS"
        links={[
          { href: "/blog", text: "Blogs" },
          { href: "#", text: "Know your Student Ambassador" },
          { href: "#", text: "Careers" },
          { href: "#", text: "About us" },
          { href: "#", text: "Cookies" },
          { href: "#", text: "Privacy Policy" },
          { href: "#", text: "Terms and Conditions" },
          { href: "#", text: "Refund Policy" },
        ]}
        columnVariant="block max-w-full min-h-[auto] order-2 mt-[42.5px]"
        listItemVariant="text-[8.5px] box-border caret-transparent list-none max-w-[50%] min-h-[auto] min-w-[50%] mb-[17px] px-[8.5px] md:text-[10px] md:max-w-none md:min-h-0 md:min-w-0 md:mb-5 md:px-5"
      />
      <FooterAppDownload />
    </div>
  );
};





