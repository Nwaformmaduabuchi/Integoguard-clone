import Image from "next/image";

interface TstCardProps {
    image: string;
    name: string;
    position: string;
    content: string;
}

const TstCard = ({content, image, name, position}:TstCardProps) => {
  return <div className="w-full h-fit rounded-lg bg-[#080808] p-8 flex flex-col border-1 gap-6 border-purple-700 ">
    <p className="text-base text-[#D1D5DB] lg:text-lg">{content}</p>
    <section className="flex gap-4 items-center ">
        <div>
            <Image src={image} alt="tst-image" width={150} height={150}
            className="rounded-full size-15 object-cover"/>
        </div>
        <div className="flex flex-col gap-2">
            <h1 className="text-lg font-semibold">{name}</h1>
            <p className="text-sm text-[#D1D5DB]">{position}</p>
        </div>
    </section>
  </div>;
};

export default TstCard;
