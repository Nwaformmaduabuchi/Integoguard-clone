'use client';

import { navLinks } from "@/lib/nav";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { Mobile } from "./Mobile";

import { useState } from "react";

const NavBar = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  return <div className="bg-black text-white w-full">
    <nav className="px-8 py-4 flex justify-between items-center md:p-4 max-w-6xl mx-auto">
        <div>
            <Link href="#">
            <Image src="/logo.png" alt="Integoguard Logo" width={150} height={50}
            className="h-10 w-auto"
            />
            </Link>
        </div>
        <div>
            <ul className="md:flex space-x-4 text-lg font-medium hidden ">
                {navLinks.map((link)=>(
                    <li key={link.name} className="hover:text-white text-gray-300 transition-colors">
                        <Link href={link.path}>{link.name}</Link>
                    </li>
                ))}
                
            </ul>
        </div>
        <div className="hidden md:block bg-white text-black px-4 py-2 rounded-full">
            <button>Get Started &rarr;</button>
        </div>
        <div className="md:hidden">
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                <FiMenu size={24}  />
            </button>
        </div>
    </nav>
    
    <Mobile close ={setIsMobileMenuOpen} open={isMobileMenuOpen} />
    
  </div>;
};

export default NavBar;
