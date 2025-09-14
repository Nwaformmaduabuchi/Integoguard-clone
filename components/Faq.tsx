'use client'
import { useState } from "react";

import Qst from "./Qst";


const Faq = () => {
    const [open,setOpen] = useState<number | null>(null)
    const faqs = [
    {  
        id:1,
      title: "Why am I not seeing my licence key in my email inbox?",
      content: "Please check your spam folder, it might be there waiting for you."
    },
    {
        id:2,
      title: "Can an email have multiple content licenses?",
      content: "Absolutely yes, an email can have multiple content licenses."
    },
    {
        id:3,
      title: "Can I request new licence for the same email?",
      content: "Yes. These are encrypted video files; you can zip the guard files and share securely."
    },
    {
        id:4,
      title: "How can I play .guard files?",
      content: "Download IntegoGuard, install it, open the Guard Player, load your file, enter licence & serial number."
    }
  ];

  const toggle = async (id:number)=>{
    if(open ===id){
        setOpen(null);
    }else{
        setOpen(id);
    }
  }

  return <div>
    <h1 className="text-2xl text-center md:text-3xl lg:text-4xl font-semibold">Faq</h1>
    <section className="flex flex-col gap-4 max-w-sm md:max-w-3xl mx-auto my-8">
        {faqs.map((elem)=>(
            <Qst key={elem.id} title= {elem.title } content={elem.content} onToggle= {()=>toggle(elem.id)} activeId={open === elem.id}/>
        )) }
    </section>
  </div>;
};

export default Faq;
