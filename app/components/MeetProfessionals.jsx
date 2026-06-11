export default function MeetProfessionals() {
  const professionals = [
    {
      name: "Craig Tiley",
      role: "CEO Tennis Australia & Australian Open",
      image: "/man.svg",
    },
    {
      name: "Stephen Farrow",
      role: "Director - Tournament, Players & International Relations",
      image: "/man2.svg",
    },
    {
      name: "Cameron Pearson",
      role: "Head Major Events - Tennis Australia",
      image: "/man3.svg",
    },
  ];

  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1150px] px-5">

       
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
                Meet our professionals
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
                max-w-md
                text-[#555]
                text-base
                md:text-lg
                leading-8
              "
            >
              Lorem Ipsum has been the industry's standard dummy
              text ever since the 1500s.
            </p>
          </div>

          <button
            className="
              h-[54px]
              w-[140px]
              rounded-full
              bg-[#99B81B]
              text-white
              text-sm
              transition
              hover:opacity-90
            "
          >
            View All
          </button>
        </div>

        
        <div
          className="
            mt-14
            grid
            grid-cols-1
            md:grid-cols-2
            xl:grid-cols-3
            gap-8
          "
        >
          {professionals.map((person) => (
            <div key={person.name}>
              
             
              <div className="overflow-hidden rounded-[12px]">
                <img
                  src={person.image}
                  alt={person.name}
                  className="
                    h-[320px]
                    md:h-[360px]
                    lg:h-[400px]
                    w-full
                    object-cover
                    transition
                    duration-500
                    hover:scale-105
                  "
                />
              </div>

             
              <div className="mt-5">
                <h3
                  className="
                    text-[32px]
                    font-semibold
                    text-black
                  "
                >
                  {person.name}
                </h3>

                <p
                  className="
                    mt-2
                    text-[18px]
                    italic
                    text-[#555]
                    leading-8
                  "
                >
                  {person.role}
                </p>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}