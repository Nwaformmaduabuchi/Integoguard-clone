interface FcardProps {
    Icon: React.ElementType;
    title: string;
    content: string;
}

const Fcard = ({Icon,title,content,}:FcardProps) => {
  return <div className="w-full bg-[#080808] rounded-lg p-6 
    flex gap-6 justify-center border-1 border-purple-700">
        <div><Icon size={30} className="text-[#7e22ce]" /></div>
    <div>
        
        <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold  text-[#FFFF] ">{title}</h1>
        <p className="text-base md:text-lg font-normal  mt-4 text-[#D1D5DB]">{content}</p>
    </div>
  </div>;
};

export default Fcard;
