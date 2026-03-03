import React from 'react'
import { FaBehance, FaTwitter, FaLinkedinIn } from "react-icons/fa";
import Kid from "./../assets/Kid.jpg"
import clickup from "./../assets/clickup.png"
import dropbox from "./../assets/dropbox.png"
import elastic from "./../assets/elastic.png"
import paychex from "./../assets/paychex.png"
import stripe from "./../assets/stripe.png"
import { Link } from 'react-router-dom';

export default function MyPageB() {
  return (
    <div className='bg-black h-screen font-nw'>
      {/*NAV*/}
      <div className='px-[85px]'>
        <div className='px-[95px] flex bg-[#1B1B1B] rounded-b-[8px] justify-between  h-[70px] items-center'>
          <div className="flex flex-1 justify-between pr-[95px]" >
            <p className='text-[#4CFF3C] text-[14px]'>Home</p>
            <p className='text-[#4CFF3C] text-[14px]'>Case Studies</p>
            <p className='text-[#4CFF3C] text-[14px]'>Testimonials</p>
            <p className='text-[#4CFF3C] text-[14px]'>Recent work</p>
            <p className='text-[#4CFF3C] text-[14px]'>Get In Touch</p>
          </div>
          {/*Icon*/}
          <div className='flex justify-between gap-6'>
            <FaLinkedinIn className='text-[#4CFF3C]/30' size={24} />
            <FaBehance className='text-[#4CFF3C]/30' size={24} />
            <FaTwitter className='text-[#4CFF3C]/30' size={24} />
          </div>
        </div>
      </div>

      {/*TExt*/}
      <div className='flex items-start justify-between px-[180px] mt-[131px]  '>
        <div className='w-[492px] h-[138px] font-bold'>
          <p className='text-[44px] text-white fond-bold Plex Mono'>
            Sombat  Jaideemak
          </p>
          <p className='text-[14px] text-[#9C9C9C] mt-[10px]'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Nesciunt
            rem odit labore unde nemo omnis sequi hic sit laudantium repellendus
            recusandae vitae ea laborum, ipsa nisi eos autem.
          </p>
          {/*Button*/}
          <button className="mt-[22px] bg-[#3F8E00] border border-[#62BA1B] rounded-[4px] 
             w-[307px] h-[63px] shadow-[0_0_40px_rgba(63,142,0,0.45)] flex items-center justify-center gap-2">
            <span className="text-white text-[16px] font-bold">
              Let's get started
            </span>
            <span className="text-white text-[18px]">{">"}</span>
          </button>
        </div>

        {/*pic*/}
        <Link to='/'>
        <div className=' h-[350px] w-[350px] rounded-full overflow-hidden'>
          <img src={Kid} className='w-full h-full object-cover' />
        </div>
        </Link>
      </div>
      {/* Worked with */}
      <p className="text-white/70 text-[12px] mt-[70px] px-[180px]">Worked with</p>
      <div className='px-[180px]'>
        <div className="mt-[20px] flex gap-30">
          {[
            { src: clickup, alt: "clickup" },
            { src: dropbox, alt: "dropbox" },
            { src: paychex, alt: "paychex" },
            { src: elastic, alt: "elastic" },
            { src: stripe, alt: "stripe" },
          ].map((item) => (
            <div
              key={item.alt}
              className="w-[160px] h-[60px] rounded-full border border-[#5FFE57] flex items-center justify-center"
            >
              <img
                src={item.src}
                alt={item.alt}
                className="max-h-[26px] max-w-[110px] object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </div>

  )
}
