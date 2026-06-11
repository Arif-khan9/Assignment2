import Image from "next/image";
import SidebarWidget from "./Sidebar";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden">
      
      <div
        className="
          min-h-screen
          bg-[url('/background.svg')]
          bg-cover
          bg-center
          bg-no-repeat
        "
      >
        
        <div className="absolute inset-0 bg-black/30" />

        
        <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-5 text-center">
          
          <h1
            className="
              text-sm
              sm:text-base
              md:text-[18px]
              font-[700]
              uppercase
            
              text-white
            "
          >
            SSA Hunter Valley
          </h1>

          
          <h2
            className="
              mt-6
              text-3xl
              sm:text-4xl
              md:text-5xl
              lg:text-[50px]
              font-light
              uppercase
              text-white
            "
          >
            Grow Your Game With The
          </h2>

          <h3
            className="
              border-b
              border-white
              pb-2
              text-3xl
              sm:text-4xl
              md:text-5xl
              lg:text-[50px]
              font-bold
              uppercase
              text-white
            "
          >
            Professionals
          </h3>

          
          <div
            className="
              mt-10
              bg-[url('/midle.svg')]
              bg-center
              bg-no-repeat
              px-4
              sm:px-8
              md:px-16
              py-3
            "
          >
            <div
              className="
                flex
                flex-wrap
                justify-center
                items-center
                gap-4
                text-white
                uppercase
                text-xs
                sm:text-sm
                md:text-lg
              "
            >
              <span className="text-[18px]">Adopt</span>

              <span className="h-2 w-2 rounded-full bg-white" />

              <span className="text-[18px]">Nurture</span>

              <span className="h-2 w-2 rounded-full bg-white" />

              <span className="text-[18px]">Deliver</span>
            </div>
          </div>

          
          <div className="mt-10 flex flex-col items-center gap-14">
            <button
              className="
                h-12
                w-36
                rounded-full
                border
                border-white
                text-white
                transition
                hover:bg-white
                hover:text-black
                text-[13px]
                cursor-pointer
              "
            >
              Register Now
            </button>

            <Image
              src="/arrow.svg"
              alt="Arrow"
              width={40}
              height={40}
              className="w-5 md:w-7"
            />
          </div>
        </div>

        
        <SidebarWidget />
      </div>
    </section>
  );
}