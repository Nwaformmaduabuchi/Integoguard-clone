import { navLinks } from "@/lib/nav";
import Image from "next/image";
import Link from "next/link";
import { FiX } from "react-icons/fi";

interface MobileProps {
  close: (value: boolean) => void;
  open?: boolean;
};
export const Mobile = ({close,open}:MobileProps) => {
  return <div className={`${open ? "translate-x-0": "translate-x-full" } flex flex-col w-2xs h-screen fixed top-0 right-0 bg-black text-white z-50 shadow-lg py-4 transform transition-transform ease-in-out duration-300 md:hidden`} >
    <div className="flex justify-between items-center p-4  ">
        <Image src="/logo.png" alt="Integoguard Logo" width={150} height={50}
        className="h-10 w-auto"
        />
        <FiX size={24} onClick={()=>close(!open)} />
    </div>
    <nav className="flex flex-col flex-1">
        <ul className="flex flex-col space-y-4 p-4 text-lg font-medium items-end">
        {navLinks.map((link) => (
           <li key={link.name} className="hover:text-white text-gray-300 ease-in-out duration-200 transition-colors">
             <Link href={link.path}>{link.name}</Link>
           </li>
        ))}
        </ul>
        <div className="p-4 mt-auto text-center">
            <button className=" bg-white text-black px-4 py-2 rounded-full">Get Started &rarr;</button>
        </div> 
    </nav>
  </div>;
};
