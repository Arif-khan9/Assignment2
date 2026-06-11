export default function ProgramsSection() {
  const programs = [
    {
      title: "Academy",
      subtitle: "Live and train with us",
      image: "/Rectangle 14.svg",
    },
    {
      title: "Camps",
      subtitle: "Train like a pro with us",
      image: "/Rectangle 18.svg",
    },
    {
      title: "Performance",
      subtitle: "Elevate your game with us",
      image: "/Rectangle16.svg",
    },
  ];

  return (
    <section className="bg-[#F8F8F8] py-20 lg:py-28">
      <div className="mx-auto max-w-[1150px] px-5">

       
        <div className="flex flex-col gap-8 lg:flex-row lg:justify-between lg:items-start">

          <div className="max-w-[650px]">
            <div className="flex items-start gap-2">
              <h2 className="text-4xl md:text-[36px] font-[700] text-black">
                Programs
              </h2>

              <span className="mt-2 h-3 w-3 rounded-full bg-[#99B81B]" />
            </div>

            <p className="mt-6 text-[#555] text-base md:text-lg leading-8">
              Lorem Ipsum has been the industry's standard dummy text
              ever since the 1500s, when an unknown printer took a
              galley of type and scrambled it to make a type specimen
              book.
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

        
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {programs.map((program, index) => (
            <div
              key={index}
              className="
                relative
                overflow-hidden
                rounded-[14px]
                group
                cursor-pointer
              "
            >
              <img
                src={program.image}
                alt={program.title}
                className="
                  h-[420px]
                  md:h-[500px]
                  w-full
                  object-cover
                  transition
                  duration-500
                  group-hover:scale-105
                "
              />

             
              <div
                className="
                  absolute
                  inset-0
                  bg-gradient-to-t
                  from-black/55
                  via-black/10
                  to-transparent
                "
              />

              
              <div
                className="
                  absolute
                  bottom-6
                  left-0
                  right-0
                  text-center
                  text-white
                "
              >
                <h3 className="text-3xl font-medium">
                  {program.title}
                </h3>

                <p className="mt-1 text-sm md:text-base text-white/90">
                  {program.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}