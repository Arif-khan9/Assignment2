
import { Camera, Mail, Phone, PlayCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#F5F5F5]">
     
      <div className="mx-auto max-w-[1400px] px-6 py-20">
        <div className="grid gap-16 lg:grid-cols-[250px_1fr]">
          
          <div className="flex justify-center lg:justify-start">
            <img
              src="/logo2.svg"
              alt="SSA"
              className='w-[150px]'
            />
          </div>

          <div>
            
            <div className="grid grid-cols-2 gap-y-8 text-center md:grid-cols-3 lg:grid-cols-6 lg:text-left text-[16px]">
              <a href="#">About Us</a>
              <a href="#">Coaches</a>
              <a href="#">News</a>
              <a href="#">Matches</a>
              <a href="#">Events</a>
              <a href="#">FAQs</a>

              <a href="#">Programs</a>
              <a href="#">Amenities</a>
              <a href="#">Blogs</a>
            </div>

           
            <div className="my-12 h-px bg-[#BFBFBF]" />

            
            <div className="grid gap-12 lg:grid-cols-2">
             
              <div>
                <h3 className="text-[20px] font-[500] text-[#99B81B]">
                  Signature Slam Academy
                </h3>

                <p className="mt-8 text-[16px] font-[400]">
                  30 Wills Hill Road, Lovedale, NSW
                </p>

                <div className="mt-10 space-y-6">
                  <div className="flex items-center gap-4">
                    <Phone
                      size={22}
                      className="text-[#99B81B]"
                    />

                    <span className="text-[16px] font-[400]">
                      +91 5642589752
                    </span>
                  </div>

                  <div className="flex items-center gap-4">
                    <Mail
                      size={22}
                      className="text-[#99B81B]"
                    />

                    <span className="text-[16px] font-[400]">
                      info@ssagroup.com
                    </span>
                  </div>
                </div>
              </div>

              
              <div>
                <h3 className="text-[36px] font-medium text-[#99B81B] text-[20px] font-[500]">
                  Connect with us
                </h3>

                <div className="mt-8 flex items-center gap-8">
                
                  <a
                    href="#"
                    className="text-[34px] font-bold leading-none"
                  >
                    f
                  </a>

                 
                  <a
                    href="#"
                    className="text-[34px] leading-none"
                  >
                    𝕏
                  </a>

                  
                  <Camera size={34} className="text-[#99B81B]" />

                  
                  <PlayCircle size={34} className="text-[#99B81B]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      
      <div
        className="
          bg-gradient-to-r
          from-[#003D67]
          via-[#165E58]
          to-[#99B81B]
        "
      >
        <div
          className="
            mx-auto
            flex
            max-w-[1400px]
            flex-col
            gap-4
            px-6
            py-5
            text-center
            text-white
            lg:flex-row
            lg:justify-between
          "
        >
          <p className='text-[16px] font-[400]'>Terms And Condition</p>

          <p className='text-[16px] font-[400]'>
            © 2023 All Rights Reserved
            www.signatureslamacademy.com
          </p>

          <p className='text-[16px] font-[400]'>Privacy Policy</p>
        </div>
      </div>
    </footer>
  );
}