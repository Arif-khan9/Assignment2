import Image from "next/image";

export default function SidebarWidget() {
  return (
    <div className="absolute right-4 bottom-10 z-20 hidden lg:flex flex-col items-end gap-5">
      {/* Weather Heading */}
      <div className="flex items-center gap-3">
        <Image src="/arrow2.svg" alt="" width={20} height={20} />

        <h1 className="text-sm uppercase text-white">Weather</h1>

        <Image src="/line.svg" alt="" width={80} height={2} />
      </div>

      {/* Weather Card */}
      <Image
        src="/sideimg.png"
        alt="Weather"
        width={250}
        height={250}
        className="w-[220px] xl:w-[250px]"
      />

      {/* Ongoing Matches */}
      <div className="flex items-center gap-3">
        <Image src="/arrow2.svg" alt="" width={20} height={20} />

        <h1 className="text-sm uppercase text-white">
          Ongoing Matches
        </h1>

        <Image src="/line.svg" alt="" width={80} height={2} />
      </div>

      {/* Score */}
      <div className="flex items-center gap-3">
        <Image src="/arrow2.svg" alt="" width={20} height={20} />

        <h1 className="text-sm uppercase text-white">Score</h1>

        <Image src="/line.svg" alt="" width={80} height={2} />
      </div>
    </div>
  );
}