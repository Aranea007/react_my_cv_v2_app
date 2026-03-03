import React from 'react'
import { Link } from 'react-router-dom'
import { FaChevronRight } from "react-icons/fa";

export default function Home() {
    return (
        <div className='bg-black h-screen flex flex-col'>
            <Link to='/MyPageA' className=' pl-[240px] mt-[156px] '>
                <button className='w-[422px] h-[158px] bg-[#01D5A2] border border-[#009672] rounded-[4px] flex items-center justify-center'>
                    <p className='text-[64px] font-bold text-white font-kanit'>Somrat</p>
                    <FaChevronRight className="text-white" />
                </button>
            </Link>

            <Link to='/MyPageB' className=' pl-[601px] mt-[98px] '>
                <button className='w-[422px] h-[158px] bg-[#3F8E00] border border-[#62BA1B] rounded-[4px] flex items-center justify-center'>
                    <p className='text-[64px] font-bold text-white font-kanit'>Sombat</p>
                    <FaChevronRight className="text-white" />
                </button>
            </Link>
        </div>
    );
}
