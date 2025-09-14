

interface Pprops {
  title: string;
  child: string;
  content: string;
  specific1: string;
  specific2?:string;
  className?: string; 
  specific3?:string;

}

const Pcard = ({ title, child, content, specific1,specific2, specific3, className }: Pprops) => {
  return (
    <div className={`${className} rounded-xl border-2 p-8 border-gray-900 flex flex-col gap-4`}>
        <div className="text-center">
      <h1 className="font-bold text-5xl">
        {title}
        <span className="text-[#D1D5DB] text-xl"> {child}</span>
      </h1>
       </div>
      <p className="text-center text-base text-[#d1d5db] font-medium sm:text-lg lg:text-xl ">{content}</p>
      <div className="flex flex-col gap-2 items-center text-base font-medium md:text-xl">
        <span>Guard Player</span>
        <span>{specific1}</span>
        <span>{specific2}</span>
        <span>{specific3}</span>
      </div>
      <button className="w-full bg-red-600 text-white py-2 px-4 rounded-lg text-center text-base lg:font-semibold fornt-normal ">
        Get Now
      </button>
    </div>
  );
};
export default Pcard;

