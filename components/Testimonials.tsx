import TstCard from "./TstCard";


const Testimonials = () => {
  return <div className="mt-32 py-4 px-6 w-full" id="tstimonials">
    <div className="flex flex-col gap-4">
        <h1 className="text-2xl text-center md:text-3xl lg:text-4xl font-semibold">Why We’re the Real Damn Deal</h1>
        <p className="text-center text-sm sm:text-base lg:text:md fornt-medium text-[#D1D5DB]">Pirates Ate Dust. They Took an L</p>
    </div>
    <section className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-sm md:max-w-5xl mx-auto my-16">
     <TstCard content="Before IntegoGuard, I was constantly worried about my premium video courses ending up on pirate sites within days of launch. It was disheartening to see my hard work and investment devalued. Since implementing IntegoGuard, that anxiety has significantly decreased. The robust encryption and licensing controls give me peace of mind knowing that my content is protected, and only paying customers can access it." image="/women.jpg" name="Trich B" position="AMI, Ceo" />
     <TstCard content="As an author of exclusive research reports, the unauthorized distribution of my work was a major concern. IntegoGuard provided the solution I desperately needed. The ability to control access, limit printing and copying, and even revoke access if necessary, has been invaluable." image="/man.jpg" name="Dr. James Okoro" position="LearnCert, Cto" />
     <TstCard content="Our fans can easily access our contents offline on their own machine at anytime of the day thanks to this fortress of an app. My customers appreciate the secure delivery, and I appreciate the control over my digital assets. IntegoGuard isn't just software; it's a vital tool for protecting my livelihood and the value of my expertise." image="/man2.jpg" name="Agasco" position="Ceo, Agasco studios" />
 
    </section>
    
    
  </div>;
};

export default Testimonials;
