import React from 'react'

const About = () => {
  return (
   <section className="py-16 lg:py-24">
  <div className="max-w-7xl mx-auto px-5">

    <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-24">

      <img
        src="a.svg"
        alt=""
        className="w-28 md:w-40 lg:w-auto"
      />

      <div className="text-center lg:text-left">
        <p className="text-lg md:text-xl lg:text-[24px] font-normal">
          To be the first venue in the world to have{" "}
          <span className="text-[#99B81B] font-[700]">
            60 multi surface courts
          </span>
          <br />
          at one location and establish first one stop tennis academy
          <br />
          in the Asia Pacific producing grand slam champions.
        </p>

        <ul className="flex flex-wrap justify-center lg:justify-start gap-6 md:gap-10 mt-10 text-lg md:text-[25px]">
          <li>
            <a className="font-semibold text-[25px] font-[600] text-black border-b-2 border-[#99B81B] pb-1">
              About Us
            </a>
          </li>

          <li className="text-[#C1C1C1]">Coaches</li>
          <li className="text-[#C1C1C1]">Vision</li>
          <li className="text-[#C1C1C1]">Mission</li>
        </ul>
      </div>
    </div>

    <div className="mt-16 flex flex-col lg:flex-row items-center justify-between gap-12">

      <div className="max-w-xl">

        <h2 className="text-3xl md:text-[36px] font-[700] text-[#000000]">
          About Us
        </h2>

        <p className="mt-4 text-gray-700 leading-7 text-[16px] font-[300]">
          To be the first venue in the world to have 60 multi
          surface courts at one location and establish first
          one stop tennis academy in the Asia Pacific
          producing grand slam champions.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-10">

          <div>
            <h3 className="text-[#99B81B] text-3xl md:text-[36px] md:font-[600] font-semibold">
              20
            </h3>
            <p >courts</p>
          </div>

          <div>
            <h3 className="text-[#99B81B] text-3xl font-semibold md:text-[36px] md:font-[600]">
              12
            </h3>
            <p className='font-[300] text-[20]'>coaches</p>
          </div>

          <div>
            <h3 className="text-[#99B81B] text-3xl font-semibold md:text-[36px] md:font-[600]">
              17
            </h3>
            <p className='font-[300] text-[20]'>years</p>
          </div>

          <div>
            <h3 className="text-[#99B81B] text-3xl font-semibold md:text-[36px] md:font-[600]" >
              10
            </h3>
            <p className='font-[300] text-[20]'>clubs</p>
          </div>
        </div>

        <button className="mt-10 h-12 px-8 text-[13px] rounded-full bg-[#99B81B] text-white">
          Read More
        </button>

      </div>

      <div className="w-full lg:w-auto">
        <img
          src="group.svg"
          alt=""
          className="w-full max-w-[500px] mx-auto"
        />
      </div>

    </div>

  </div>
  <div
    className="
      bg-[url('/img.svg')]
      bg-cover
      bg-center
      bg-no-repeat
      min-h-[350px]
      lg:min-h-[450px]
      flex
      items-center
      mt-20
      py-10
    "
  >
    <div className="max-w-4xl mx-auto px-5">

      <p
        className="
          text-white
          text-2xl
          md:text-3xl
          lg:text-[35px]
          font-semibold
          leading-relaxed
          md:font-[600]
        "
      >
        ‘’ We have created an environment ideal for
        building craft. Our goal is to be recognized
        as the best tennis performance centre in
        the world. ”
      </p>

      <div className="w-40 md:w-60 h-[1px] bg-white mt-10" />

      <h3 className="mt-8 text-white text-lg md:text-20px">
        John Doe
      </h3>

      <p className="text-gray-300 text-[16px]">
        Chairman
      </p>

    </div>
  </div>
</section>
  )
}

export default About
