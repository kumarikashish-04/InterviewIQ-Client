import React from 'react'
import { BsRobot } from 'react-icons/bs'

const Footer = () => {
  return (
    <div className='bg-[#f3f3f3] flex justify-center px-4 pb-10 pt-10'>

      <div className='w-full max-w-6xl bg-white 
      rounded-[24px] shadow-sm border border-gray-200 py-10 px-6 text-center'>

        {/* Logo */}
        <div className='flex justify-center items-center gap-3 mb-4'>
          <div className='bg-black text-white p-2 rounded-lg'>
            <BsRobot size={18} />
          </div>
          <h2 className='font-bold text-lg'>InterviewIQ.AI</h2>
        </div>

        {/* Description */}
        <p className='text-gray-500 text-sm max-w-xl mx-auto leading-relaxed'>
          AI-powered interview preparation platform designed to improve communication skills,
          technical knowledge, and professional confidence through smart, real-time feedback.
        </p>

        {/* Divider */}
        <div className='border-t border-gray-200 my-6'></div>

        {/* Bottom */}
        <p className='text-gray-400 text-xs'>
          © {new Date().getFullYear()} InterviewIQ.AI • All rights reserved
        </p>

      </div>
    </div>
  )
}

export default Footer