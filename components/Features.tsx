import { 
  Settings, 
  Globe, 
  Fingerprint, 
  Signal, 
  Cloud ,
    Settings2,
    CheckCheck
} from "lucide-react";
import Fcard from "./Fcard";
import Image from "next/image";
import Article from "./Article";

const Features = () => {
  return <div className="mt-32" id="features">
    <section className="flex flex-col gap-y-8">
        <h1 className="text-2xl md:text-3xl lg:text-4xl text-center font-bold">Features loved by everyone</h1>
        <p className="text-base md:text-lg font-normal text-center">Protects your videos from being copied, shared, or uploaded elsewhere Secures playback to a single device per user, without sharing & leaks Lets you sell globally and play offline, even without an internet connection Tracks content usage so you can see exactly who’s watching and when Gives you the tools to manage licenses, revoke access, and get paid on your terms Requires no tech background to use, it’s super simple</p>
    </section>
    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center max-w-sm md:max-w-7xl mx-auto my-16">
      <Fcard Icon={Globe} title ="Global" content ="Your content is not geographically restricted as your audience can easily download the guard files from any source, giving your more opportunity to reach more people." />
      <Fcard Icon={Signal} title="Insights" content="Gain plain and simple insights on number contents you have and how people interact with your contents."/>
      <Fcard Icon={Cloud} title = "Distributed backup" content="Since users can download your 'guard' contents, you are assured that your contents would always be available to them."/>
      <Fcard Icon={Fingerprint} title="Integrity" content="Your contents are yours and yours alone, audience or fans can download and play guard files that are strictly licenced for their one-time authorization so they can access the contents."/>
      <Fcard Icon={Settings2} title="Receive payouts" content="Recieve payouts through your own way and give access to anyone from anywhere."/>
     <Fcard Icon={Settings} title="Advanced configurations" content="Plays guard files offline on user owned machine, 1 licence per machine, multi stage DRM protection, flexible file distribution options."/>
    </section>

    <section className="w-full p-2 flex flex-col md:flex-row gap-20 justify-center items-center my-8">
        <Image src="/player.png" alt="features image" width={600} height={400}
        className="w-full aspect-[3/2] object-cover shadow-purple-700 shadow-md lg:max-w-xl" />

        <div>
            <h1 className="text-2xl md:text-3xl lg:text-4xl my-12 font-semibold">What You Get</h1> 
            <div className="flex flex-col gap-6">

            <Article Icon={CheckCheck} title="Guard Player" content="A secure player that locks content to a single authorized machine." />

            <Article Icon={CheckCheck} title="Guard Console" content="A control panel to upload, license, revoke, and track content in real time." />
            </div>
        </div>
    </section>

    <section className="w-full p-2 flex flex-col md:flex-row gap-20 justify-center items-center">
        <div>
            <h1 className="text-2xl md:text-3xl lg:text-4xl my-12 font-semibold">Smash the Pirates, Stack Your Gold</h1> 

            <div className="flex flex-col gap-6">
            <Article Icon={CheckCheck} title="Offline Access" content="Users can download and play protected files on their devices offline." />

            <Article Icon={CheckCheck} title="AI Integrity" content="Ensure only licensed users access your files, without you lifting a finger." />
            </div>
        </div>

        <Image src="/Screenshotlicence.png" alt="screenshotlicence image" width={400} height={300}
        className="w-full aspect-[3/2] object-cover shadow-purple-700 shadow-md lg:w-max-w-xl" />

        
    </section>

  </div>;
};

export default Features;
