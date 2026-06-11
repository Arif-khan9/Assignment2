export default function KeyFeatures() {
  const features = [
    "First venue in the world",

    "First venue in the world to have 60 multi surface courts (20 clay & 30 hard + 10 natural grass) at one location alongside a stadium",

    "First facility in the world to have capabilities to hold WTA & ATP events on any three court surface at one location",

    "First tennis academy in the world to have capabilities to stage WTA & ATP events too",

    "First venue in the world with tennis academy, Equestrian Centre, 18 holes golf course, Exhibition Centre, Aboriginal Art & Culture Museum, Stadium; 5 Star Hunter Valley resort and airport all in 500 meters radius",

    "First one stop tennis academy in Asia Pacific",
  ];

  return (
    <section className="relative overflow-hidden bg-white py-20 lg:py-28">
      
      <div
        className="
          absolute
          left-0
          top-0
          h-full
          w-[35%]
          bg-[url('/mesh-left.svg')]
          bg-no-repeat
          bg-left-top
          bg-contain
          opacity-50
          pointer-events-none
        "
      />

     
      <div
        className="
          absolute
          bottom-0
          right-0
          h-[300px]
          w-full
          bg-[url('/mesh-bottom.svg')]
          bg-no-repeat
          bg-right-bottom
          bg-contain
          opacity-50
          pointer-events-none
        "
      />

      <div className="relative z-10 mx-auto max-w-[1100px] px-6">
       
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <div className="flex items-start gap-2">
              <h2 className="text-4xl font-bold text-black md:text-[36px]">
                key Features
              </h2>

              <div className="mt-2 h-3 w-3 rounded-full bg-[#99B81B]" />
            </div>

            <p className="mt-5 text-[16px] text-[#666]">
              Lorem Ipsum has been the industry's standard dummy text ever
              since the 1500s.
            </p>
          </div>

          <button
            className="
              h-[54px]
              w-[170px]
              rounded-full
              bg-[#99B81B]
              text-sm
              text-white
              transition
              hover:opacity-90
            "
          >
            Register Now
          </button>
        </div>

      
        <div className="mt-16 grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-x-24 text-[16px]">
          {[0, 1].map((column) => (
            <div key={column} className="space-y-10">
              {features.map((item, index) => (
                <div
                  key={`${column}-${index}`}
                  className="flex items-start gap-4"
                >
                  <span className="mt-[2px] text-xl text-[#99B81B]">
                    →
                  </span>

                  <p className="leading-8 text-[#444]">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}