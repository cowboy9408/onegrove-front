export const LeftCont = ({ children }) => {
  return (
    <>
      <div
        className={`hidden lg:block space-y-[12px] pt-[40px] pb-[40px] pl-[40px]`}
      >
        {children}
      </div>
      <div className="lg:hidden flex items-center relative overflow-x-auto pl-0 text-[12px] text-black font-bold
        before:block before:absolute before:inset-x-0 before:bottom-0 before:h-px before:bg-themeGrayF2 before:z-0"
       >
        {children}
      </div>
    </>
  );
};

export const RightCont = ({ children, className }) => {
  return (
    <div
      className={`col-span-1 lg:col-span-3 lg:border-l border-themeGreen20 ${ 
        className ? className : '' 
      }`}
    >
      {children}
    </div>
  );
};

export default function ContentBlock({ children, className, id }) {
  return (
    <div
      className={`grid grid-cols-1 lg:grid-cols-4 ${
        className ? className : ''
      }`}
      // id="tab-wrap"
      id={`${id ? id : ''}`}
    >
      {children}
    </div>
  );
}
