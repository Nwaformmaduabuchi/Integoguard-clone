interface ArticleProps{
    Icon: React.ElementType;
    title: string;
    content: string;
}

const Article = ({Icon,title,content}:ArticleProps) => {
  return <div className="p-4 flex flex-col gap-4">
           
            <div className="flex gap-4 items-center ">
                   <Icon size={20} />
                 <span className="text-base md:text-xl lg:text-2xl font-medium">{title}</span>
            </div>
                <p className="text-base md:text-lg text-[#D1D5DB]">{content}</p>
            </div>
};

export default Article;
