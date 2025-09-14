import Image from "next/image";


const companies = [
  {
    id: 1,
    logo: "/download (1).png", 
  },
  {
    id: 2,
    logo: "/download (2).png",
  },
  {
    id: 3,
    logo: "/download (3).png",
  },
  {
    id: 4,
    logo: "/download (4).png",
  },
  {
    id: 5,
    logo: "/download (5).png",
  },
  
];


const Scroll = () => {
  return <div className="w-[60%] mx-auto mt-16 flex py-4 bg-black overflow-hidden">

    <section className="w-full flex gap-10 items-center animate -scroll">
        {[ ...companies, ...companies,...companies].map((company, index)=>(
            <div key={`${company.id}-${index} `} className="shrink-1">
                <Image  src={company.logo} alt={`company-logo`}
                width={150} height={150} />
            </div>
        ))}
    </section>
  </div>;
};

export default Scroll;
