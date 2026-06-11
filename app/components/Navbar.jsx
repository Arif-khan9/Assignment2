import Image from "next/image";

export default function   Navbar() {
  const navLinks = [
    "About Us",
    "Matches",
    "Programs",
    "Coaches",
    "Amenities",
    "Events",
    "News",
    "Blogs",
  ];

  return (
    <header className="w-full bg-white">
      <nav
        className="mx-auto flex h-[83px] items-center justify-between px-4 sm:px-6 md:px-10 lg:px-[4vw]"
        aria-label="Main Navigation"
      >
        <a href="/logo.svg" aria-label="Home">
          <Image
            src="/logo.svg"
            alt="SSA Logo"
            width={60}
            height={38}
            priority
            className="h-auto w-10 md:w-14"
          />
        </a>

        <ul className="hidden lg:flex items-center gap-[1.5vw]">
          {navLinks.map((item) => (
            <li key={item}>
              <a
                href="#"
                className="text-[13px] font-normal text-black transition hover:opacity-70"
              >
                {item}
              </a>
            </li>
          ))}
        </ul>

        <button
          className="hidden md:block rounded-full border border-[#D2F24F] px-6 py-2 text-white"
          type="button"
        >
          Contact Us
        </button>

        <button
          className="flex flex-col gap-1 lg:hidden"
          aria-label="Open Menu"
          type="button"
        >
          <span className="h-[2px] w-6 bg-black"></span>
          <span className="h-[2px] w-6 bg-black"></span>
          <span className="h-[2px] w-6 bg-black"></span>
        </button>
      </nav>
    </header>
  );
}
