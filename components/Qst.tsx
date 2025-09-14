
import { Plus } from 'lucide-react';

interface QstProps {
    title:string;
    content:string;
    onToggle:()=>void;
    activeId:boolean
}

const Qst = ({title, content,onToggle,activeId}:QstProps) => {
    
    
  return <div className={` p-4 border border-gray-900 rounded-lg flex flex-col gap-8 transition-transform duration-600`}>
    <h1 className="text-[#d1d5db] text-base sm:text-lg font-semibold md:text-xl cursor-pointer  flex gap-4 items-center text-center readOnly">{title} <span className="ml-auto"> <Plus
    onClick={onToggle}
           
          /> </span></h1>

   <p className={`text-[#d1d5db] ${activeId ? "": "hidden"}`}>{content}</p>

  </div>;
};

export default Qst;
