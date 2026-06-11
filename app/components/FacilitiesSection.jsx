export default function FacilitiesSection() {
  const facilities = [
    {
      title: "Tennis",
      image: "/gross.svg",
      tags: ["9 Clay Courts", "4 Hard Courts"],
    },
    {
      title: "Accommodation",
      image: "/badroom.svg",
      tags: ["5 Star Hotel"],
    },
  ];

  return (
    <section className="relative bg-white overflow-hidden">
    
      <div className="max-w-[1100px] mx-auto px-5 pt-20 lg:pt-28">
        <div className="max-w-[420px]">
          <div className="flex items-start gap-2">
            <h2 className="text-[36px] font-[700] text-black">
              Facilities
            </h2>

            <span className="h-3 w-3 rounded-full bg-[#99B81B] mt-2" />
          </div>

          <p className="mt-5 text-[#555] leading-8 text-[16px] font-[300]">
            Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s,
          </p>
        </div>
      </div>

     
      <div
        className="
          relative
          mt-[180px]
          bg-gradient-to-r
          from-[#003C67]
          via-[#115E57]
          to-[#709A26]
          min-h-[420px]
          lg:min-h-[430px]
        "
      >
        
        <div
          className="
            absolute
            right-0
            bottom-[-50px]
            text-[350px]
            font-bold
            text-white/10
            leading-none
            select-none
          "
        >
          2
        </div>

        
        <div
          className="
            absolute
            left-1/2
            -translate-x-1/2
            -top-[160px]
            w-full
            max-w-[1100px]
            px-5
          "
        >
          <div className="grid md:grid-cols-2 gap-14">

            {facilities.map((item) => (
              <div key={item.title}>
                
                <div className="relative">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="
                      h-[330px]
                      w-full
                      object-cover
                      rounded-[12px]
                    "
                  />

                  
                  <button
                    className="
                      absolute
                      left-1/2
                      top-1/2
                      -translate-x-1/2
                      -translate-y-1/2
                      h-12
                      w-12
                      rounded-full
                      bg-white
                      flex
                      items-center
                      justify-center
                      shadow-lg
                    "
                  >
                    ▶
                  </button>
                </div>

                
                <div className="mt-8 text-white">
                  <h3 className="text-[28px] font-semibold">
                    {item.title}
                  </h3>

                  <div className="flex flex-wrap gap-3 mt-4">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="
                          bg-white
                          text-[#444]
                          text-sm
                          px-4
                          py-1
                          rounded-full
                        "
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <p className="mt-5 text-white/90 leading-8">
                    Lorem Ipsum has been the industry's standard
                    dummy text ever since the 1500s,
                  </p>
                </div>
              </div>
            ))}

          </div>
        </div>
      </div>
    </section>
  );
}