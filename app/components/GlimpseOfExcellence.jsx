export default function GlimpseOfExcellence() {
  return (
    <section className="relative overflow-hidden bg-[#F8F8F8] py-20 lg:py-28">

      
      <img
        src="/"
        alt=""
        className="
          absolute
          inset-0
          h-full
          w-full
          object-cover
          opacity-40
          pointer-events-none
        "
      />

      <div className="relative z-10 mx-auto max-w-[1150px] px-5">

        
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">

          <div>
            <div className="flex items-start gap-2">
              <h2
                className="
                  text-4xl
                  md:text-[36px]
                  font-[700]
                  text-black
                "
              >
                A Glimpse of Excellence
              </h2>

              <span
                className="
                  mt-2
                  h-3
                  w-3
                  rounded-full
                  bg-[#99B81B]
                "
              />
            </div>

            <p
              className="
                mt-5
                text-[16px]
                text-[#666]
              "
            >
              Lorem Ipsum has been the industry's standard dummy text
              ever since the 1500s.
            </p>
          </div>

          <button
            className="
              h-[54px]
              w-[170px]
              rounded-full
              bg-[#99B81B]
              text-white
              text-sm
              transition
              hover:opacity-90
            "
          >
            Register Now
          </button>
        </div>

       
        <div
          className="
            mt-14
            grid
            grid-cols-1
            lg:grid-cols-[340px_1fr]
            gap-6
          "
        >
          
          <div>
            <img
              src="/Rectangle 12.svg"
              alt="Tennis Player"
              className="
                h-full
                w-full
                rounded-[12px]
                object-cover
              "
            />
          </div>

          
          <div>
            <img
              src="/Rectangle 13.svg"
              alt="Tennis Courts"
              className="
                h-full
                w-full
                rounded-[12px]
                object-cover
              "
            />
          </div>
        </div>
      </div>
    </section>
  );
}