export default function LaunchingSection() {
  const locations = [
    ["Hunter Valley Golf And Country Club", "220m"],
    ["Rydges Resort Hunter Valley", "550m"],
    ["Cressnock Airport", "1.7km"],
    ["Cressnock CBD", "7km"],
    ["Nulkaba Public School", "4.8km"],
    ["Cressnock Hospital", "7.3km"],
    ["Mcdonalds, KFC, Oporto", "7km"],
  ];

  return (
    <section className="bg-white py-16 lg:py-24 overflow-hidden">
      <div className="max-w-[1366px] mx-auto">

       
        <div className="overflow-hidden mb-12">
          <div className="flex items-center gap-8 whitespace-nowrap text-[30px] md:text-[50px] font-bold uppercase">

            <span className="text-[#99B81B]">ADOPT</span>

            <span className="text-[#99B81B]">•</span>

            <span
              className="text-transparent"
              style={{
                WebkitTextStroke: "1px #99B81B",
              }}
            >
              NURTURE
            </span>

            <span className="text-[#99B81B]">•</span>

            <span className="text-[#99B81B]">
              DELIVER
            </span>

            <span className="text-[#99B81B]">•</span>

            <span
              className="text-transparent"
              style={{
                WebkitTextStroke: "1px #99B81B",
              }}
            >
              ADOPT
            </span>

            <span className="text-[#99B81B]">•</span>

            <span className="text-[#99B81B]">
              NURTURE
            </span>
          </div>
        </div>

        <div className="grid lg:grid-cols-[430px_1fr]">

         
          <div
            className="
              bg-gradient-to-r
              from-[#014A79]
              via-[#2E7B45]
              to-[#8DB31C]
              text-white
              px-8
              py-10
              lg:px-14
              lg:py-14
            "
          >
            <p className="text-[15px] uppercase">
              Launching
            </p>

            <h2
              className="
                mt-8
                text-[32px]
                lg:text-[42px]
                font-bold
                leading-tight
              "
            >
              Signature Slam Academy
              <br />
              Hunter Valley
            </h2>

            <h3
              className="
                mt-8
                text-[20px]
                font-semibold
              "
            >
              SSA Connectivity
            </h3>

            <div className="mt-8 space-y-6">
              {locations.map(([name, distance]) => (
                <div
                  key={name}
                  className="flex items-center gap-3"
                >
                  <span>⌖</span>

                  <span className="text-sm whitespace-nowrap">
                    {name}
                  </span>

                  <div className="flex-1 border-b border-dashed border-white/40" />

                  <span className="text-sm">
                    {distance}
                  </span>
                </div>
              ))}
            </div>
          </div>

         
          <div>
            <img
              src="/office.png"
              alt="Hunter Valley"
              className="
                w-full
                h-[350px]
                md:h-[500px]
                lg:h-full
                object-cover
              "
            />
          </div>

        </div>
      </div>
    </section>
  );
}