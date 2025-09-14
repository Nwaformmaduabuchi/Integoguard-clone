

const Card = ({ Icon, description ,content}: { Icon: React.ElementType, description: string, content:string }) => {
  return (
    <div className="w-full bg-black p-4 rounded-lg border-t  text-base md:text-lg text-center flex flex-col items-center max-w-sm">
      <Icon  className ="my-12" size ={100}/>
      <h1 className="mt-4">{description}</h1>
      <p className="text-gray-300 mt-4">{content}</p>
    </div>
  );
};

export default Card;
