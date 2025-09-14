import Image from "next/image";
import React from "react";
import { Twitter,Facebook,Instagram } from 'lucide-react';
import Link from "next/link";

const Footer = () => {
  return <div className="p-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 w-full sm:max-w-lg md:max-w-2xl mx-auto gap-8">
    <section className="grid grid-cols-1 ">
        <div className="flex flex-col gap-4 p-4">
            <Image src="/logo.png" alt="logo-image" width={125} height={125}/>
        <div>
        <h1>Xelaware HQ,
           Ifite-Awka,
          Anambra, Nigeria.
        </h1>
        </div>
         <div className="flex justify-center flex-col gap-4">
            <h1 className="text-2xl mdtext-4xl">Follow Us</h1>
            <div className="flex gap-2"><Facebook />
            <Instagram />
            <Twitter />
            </div>
        </div>
    </div>
    </section>

    <section className="flex flex-col gap-6">
        <h1 className="text-xl font-semibold md:text-3xl ">Company</h1>
        <ul className="flex flex-col gap-4 text-[#d1d5db]">
            <Link href="#">Use cases</Link>
        <Link href="#">Integrations</Link>
        <Link href="#">Change logs</Link>
        <Link href="#">Blogs</Link>
        <Link href="#">Contact</Link>
        </ul>
    </section>

    <section className="flex flex-col gap-6" >
        <h1 className="text-xl md:text-3xl font-semibold">Resources</h1>
        <ul className="flex flex-col gap-4 text-[#d1d5db]">
            <Link href="#">About us</Link>
        <Link href="#">FAQ</Link>
        <Link href="#">Contact us</Link>
        <Link href="#">Privacy policy</Link>
       
        </ul>
        
    </section>
  </div>;
};

export default Footer;
