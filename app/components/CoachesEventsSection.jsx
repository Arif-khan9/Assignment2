export default function CoachesEventsSection() {
  return (
    <section className="bg-white">
      <div className="grid grid-cols-1 lg:grid-cols-2">

      
      <div 
  className="relative h-[300px] md:h-[340px]  bg-[url('/boll.svg')] overflow-hidden bg-cover "
>
  
  <div className="absolute inset-0 bg-black/15" />

 
  <div className="relative z-10 flex h-full flex-col justify-center px-6 md:px-12 lg:px-20 text-white">
    <div className="flex items-start gap-3">
      <h2 className="text-3xl md:text-[42px] font-bold">
        Our Coaches
      </h2>
      <span className="mt-2 h-3 w-3 rounded-full bg-white" />
    </div>

    <p className="mt-6 max-w-[420px] text-[15px] md:text-[16px] leading-8">
      Lorem Ipsum has been the industry's standard
      dummy text ever since the 1500s,
    </p>

    <button className="mt-8 flex items-center gap-3 text-[16px] md:text-[18px]">
      Read More
      <span>⟶</span>
    </button>
  </div>
</div>


      
        <div className="relative h-[300px] md:h-[340px] overflow-hidden bg-[#9DB715]">

          {/* Watermark */}
          <img
            src="/events.svg"
            alt=""
            className="
              absolute
              right-0
              top-0
              h-full
              w-[40%]
              object-cover
              opacity-90
              pointer-events-none
            "
          />

          {/* Content */}
          <div className="relative z-10 flex h-full flex-col justify-center px-6 md:px-12 lg:px-20 text-white">
            <div className="flex items-start gap-3">
              <h2 className="text-3xl md:text-[42px] font-bold">
                Events
              </h2>

              <span className="mt-2 h-3 w-3 rounded-full bg-white" />
            </div>

            <p className="mt-6 max-w-[420px] text-[15px] md:text-[16px] leading-8">
              Lorem Ipsum has been the industry's standard
              dummy text ever since the 1500s,
            </p>

            <button className="mt-8 flex items-center gap-3 text-[16px] md:text-[18px]">
              Read More
              <span>⟶</span>
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}