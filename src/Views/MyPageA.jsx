import React from 'react'
import hello from './../assets/hello.png'
import { FaGithub, FaInstagramSquare, FaTwitter, FaLinkedinIn } from "react-icons/fa";
import Profile from './../assets/Profile.jpg'
import { Link } from 'react-router-dom';

export default function MypageA() {
  return (
    <div className='bg-black h-screen flex flex-col w-max-[1280px] h-[720px] font-en' >
      {/*NAV*/}
      <div className='flex items-center mt-[45px] px-[113px] '>
        <div className='flex flex-1'>
          <p className='text-white items-start text-[14px]'>Portfolio </p>
          <p className='text-white pl-[34px] text-[14px]'>About Me</p>
          <p className='text-white pl-[28px] text-[14px]'>Get In Touch</p>
        </div>
        {/*LOGO*/}
        <div className='flex flex-1 justify-center w-[66px] h-[43.71px]'>
          <img src={hello} />
        </div>
        {/*Social Icons*/}
        <div className="flex flex-1 gap-6 justify-end">
          <FaGithub className='text-white rounded-full ' size={24} />
          <FaInstagramSquare className='bg-white rounded-full ' size={24} />
          <FaTwitter className='bg-white rounded-full ' size={24} />
          <FaLinkedinIn className='bg-white rounded-full ' size={24} />
        </div>
        <div>

        </div>
      </div>
      {/*ตัวหนังสือ*/}
      <div className='text-center mt-[84.28px]'>
        <p className='font-Mono leading-[1]'>
          <span className="block text-[40px] text-white">Somrak Sudyodjing</span>
          <span className="block text-[36px] text-[#01D5A2]">
            <span>Freelance</span>
            <span className="ml-2">Web Developer</span>
          </span>
          <span className="block text-[36px] text-white">Based In THAILAND</span>
        </p>
      </div>
      <div className=' flex flex-1 justify-center mt-[34px]'>
        <Link to='/'>
        <img src={Profile} className='h-[228px] w-[228px] rounded-full border border-[#01D5A2] px-[10px] py-[10px]'/>
        </Link>
      </div>
    </div>
  )
}
