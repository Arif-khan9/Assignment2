export default function FacilitiesRowTwo() {
  const facilities = [
    {
      title: "Fitness",
      image: "/zym.svg",
      tags: ["Gym", "Fitness Room"],
    },
    {
      title: "Recovery",
      image: "/water.svg",
      tags: ["Spa", "Pool", "Massage"],
    },
  ];

  return (
    <section className="bg-[#F8F8F8] py-20 lg:py-28">
      <div className="mx-auto max-w-[1100px] px-5">

        <div className="grid md:grid-cols-2 gap-14 lg:gap-20">

          {facilities.map((item) => (
            <div key={item.title}>

              
              <div className="relative overflow-hidden rounded-[14px]">
                <img
                  src={item.image}
                  alt={item.title}
                  className="
                    h-[260px]
                    md:h-[340px]
                    lg:h-[380px]
                    w-full
                    object-cover
                  "
                />

                <button
                  className="
                    absolute
                    left-1/2
                    top-1/2
                    flex
                    h-12
                    w-12
                    -translate-x-1/2
                    -translate-y-1/2
                    items-center
                    justify-center
                    rounded-full
                    bg-white
                    shadow-lg
                  "
                >
                  ▶
                </button>
              </div>

              
              <div className="mt-8">
                <h3
                  className="
                    text-[28px]
                    md:text-[34px]
                    font-semibold
                    text-black
                  "
                >
                  {item.title}
                </h3>

              
                <div className="mt-4 flex flex-wrap gap-3">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="
                        rounded-full
                        bg-[#99B81B]
                        px-4
                        py-1
                        text-sm
                        text-white
                      "
                    >
                      {tag}
                    </span>
                  ))}
                </div>

               
                <p
                  className="
                    mt-6
                    max-w-[420px]
                    text-[16px]
                    leading-8
                    text-[#555]
                  "
                >
                  Lorem Ipsum has been the industry's standard
                  dummy text ever since the 1500s,
                </p>
              </div>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}