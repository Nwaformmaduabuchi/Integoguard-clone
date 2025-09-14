
import { CirclePlay } from 'lucide-react';
import Image from 'next/image';

const Hero = () => {
  return <div className="mt-12">
    <div className="max-w-6xl mx-auto md:px-8 flex flex-col justify-center items-center">
        <h1 className="text-center lg:text-7xl md:leading-20 md:text-3xl text-xl font-semibold text-gray-400">F*ck Pirates <br />
         Want to Lock Your Content & Keep What&#8217;s Yours?
       </h1>
       <p className="text-xs md:text-lg font-normal text-gray-300 text-center my-10 leading-normal">A full anti-piracy system for creators who want control, security, and peace of mind.<br/> Stop leaks. Launch faster. Get paid.</p>

         <div className="flex gap-4">
          <button className=" bg-[#7e22ce] text-white px-4 py-2 rounded-md shadow-purple-700 shadow-lg transition-transform hover:scale-105 duration-300">Start for free!</button>
          <button className="flex gap-2 bg-black text-white hover:bg-white hover:text-black px-4 py-2 rounded-md shadow-2xl"> 
            <CirclePlay />
             <span>Learn More</span></button>
        </div>
        <div className='w-full max-w-4xl mt-12'>
            <Image src="/dashboard-home.png" alt="license image" width={600} height={400}
            className=" w-full h-auto  object-cover shadow-purple-700 shadow-lg"
            />
        </div>
 </div>
    
              
  </div>;
};

export default Hero;



