import React from "react";

const Contact = () => {
  return <div className="flex flex-col gap-8 my-20" id="contact">
    <section className="flex flex-col gap-4 items-center">
        <h1 className="text-semibold text-2xl sm:text-3xl lg:text4">Still have questions?</h1>
        <button className="w-fit outline-1 rounded-full md:py-3 md:px-6 py-2 px-4 outline-gray-700 text-base md:textxl">Contact Us</button>
        </section>
    <section className="w-full flex flex-col sm:flex-row sm:max-w-lg mx-auto mt-16 md:max-w-xl  gap-4 border rounded-lg border-gray-900 items-center justify-center p-4">
        <div className="text-[#d1d5db]">
            <h1 className="text-semibold text-2xl sm:text-3xl lg:text4 text-[#d1d5db]">Join Our Newsletter</h1>
            <p className="text-xs  font-medium md:text-sm">Get the latest Integoguard drops</p>
        </div>
        <div className="flex gap-2">
        <input type="text" placeholder="email" className="py-2 px-3 outline-1 outline-gray-700 rounded-lg"/>
        <button  className="outline-1 rounded-full py-2 px-4 outline-gray-700">SignUp</button>
        </div>
    </section>
  </div>;
};

export default Contact;
