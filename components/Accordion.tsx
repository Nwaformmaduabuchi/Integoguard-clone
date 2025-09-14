import { Battery, Zap, Rocket } from "lucide-react";
import Card from "./Card";


const Accordion = () => {
  return <div className="mt-20 flex flex-col">
    <h1 className="my-16 text-center text-2xl sm:text-3xl lg:text-5xl font-semibold text-gray-300">Pirate-Proof Your Empire</h1>
    <p className="text-base sm:text-md text-center px-8">If you sell courses, films, or video content, piracy is costing you money and control. Without protection, your hard work can be downloaded, shared, and resold without your permission (within hours of release!). IntegoGuard stops that from happening. It keeps your content locked to your customers only, plays offline, and gives you full control over who accesses what.</p>
    <section className="mt-6 grid grid-cols-1 md:grid-cols-2
     lg:grid-cols-3 gap-8 justify-items-center max-w-6xl mx-auto">
        <Card Icon={Rocket} description="Minimize hours spent" content = "Spend less time protecting your videos. With integoguard you can launch faster and ship to everyone in seconds, no tech skills required."/>
      <Card Icon={Battery} description="Simple to use"   content = "We designed the app with creators and their fan base in mind, and took the time to design a sleek user friendly interface that just works out of the box, you dont even need an account to play a guarded video."/>
      <Card Icon={Zap} description="Speed up your champaign" content= "Now you can worry less about content piracy and focus more on marketting to earn more for your work, because we got you covered." />
        
    </section>
  </div>;
};

export default Accordion;
