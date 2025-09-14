import Pcard from "./Pcard";
    

const Pricing = () => {
  return <div className="flex flex-col gap-12 my-20" id="pricing">
    <div className="space-y-2">
    <h1 className="text-2xl md:text-3xl lg:text-4xl text-center font-bold">Pricing</h1>
    <p className="text-center text-sm sm:text-base lg:text:md fornt-medium text-[#D1D5DB]">F*ck Freebies for Pirates. Pay for Power.</p>
    </div>
    <section className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-sm md:max-w-5xl mx-auto my-8">
    <Pcard title="Free" child="-3days" content="Try the system with no risk. Lock your files, test playback, and see how it works." specific1="Basic Player" specific2="Guard Console" specific3="Anti-Piracy" />

    <Pcard title="$24.99" child="/mo" content="Best for solo creators and small teams who want full control over content distribution.

" specific1="Guard Console" specific2="Multi-DRM Beast" specific3="Full Analysis" className="border border-red-600" />

    <Pcard title="$250 " child="/mo" content="For course platforms, production teams, or studios managing high-volume content." specific1="Guard Console" specific2="Full Anti-Piracy" specific3="Analytics Edge"/>
    </section>
  </div>;
};

export default Pricing;