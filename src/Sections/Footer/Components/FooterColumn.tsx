export type FooterColumnProps = {
  title: string;
  links: Array<{
    href: string;
    text: string;
  }>;
  columnVariant: string;
  listItemVariant: string;
};

export const FooterColumn = (props: FooterColumnProps) => {
  return (
    <div
      className={`text-[8.5px] box-border caret-transparent max-w-full px-[12.75px] md:text-[10px] md:max-w-none md:order-none md:mt-0 md:pl-0 md:pr-[30px] ${props.columnVariant}`}
    >
      <div className="text-white text-[15px] font-semibold box-border caret-transparent leading-[13.6px] uppercase mb-[21.25px] md:text-sm md:leading-4 md:mb-8">
        {props.title}
      </div>
      <ul className="text-[12px] items-start box-border caret-transparent flex flex-wrap ml-[-8.5px] mr-[-8.5px] max-h-[255px] w-full pl-0 md:text-[10px] md:[align-items:normal] md:block md:flex-nowrap md:max-h-none md:w-auto md:-mx-5">
        {props.links.map((link, index) => (
          <li key={index} className={props.listItemVariant}>
            <a
              href={link.href}
              className="text-white text-[20px] font-normal box-border caret-transparent leading-[17.85px] opacity-60 md:text-sm md:leading-[21px] hover:opacity-100"
            >
              {link.text}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};
