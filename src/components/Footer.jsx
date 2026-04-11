import React from 'react'
import { BsRobot } from 'react-icons/bs'

const Footer = () => {
  return (
    <footer className='bg-bg px-4 pb-12 pt-12 transition-colors duration-500'>
      <div className='max-w-6xl mx-auto bg-surface rounded-[40px] border border-border py-12 px-8 text-center shadow-sm relative overflow-hidden'>
        {/* Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-primary/5 blur-3xl rounded-full -translate-y-1/2" />
        
        <div className='relative z-10'>
          <div className='flex justify-center items-center gap-3 mb-6'>
            <div className='bg-primary text-white p-2.5 rounded-xl shadow-lg shadow-primary/20'>
              <BsRobot size={22} />
            </div>
            <h2 className='font-black text-2xl text-text-main tracking-tight'>Interview<span className="text-primary italic">IQ</span></h2>
          </div>

          <p className='text-text-muted text-sm max-w-lg mx-auto leading-relaxed font-medium mb-10'>
            Level up your career with AI-driven intelligence. We simulate precision-engineered interview scenarios to ensure you're ready for any challenge.
          </p>

          <div className='w-full max-w-md mx-auto h-px bg-gradient-to-r from-transparent via-border to-transparent mb-10' />

          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <p className='text-text-muted text-xs font-bold uppercase tracking-widest'>
              © {new Date().getFullYear()} InterviewIQ.AI • NEXT GEN PREP
            </p>
            <div className="flex gap-8">
              {['Features', 'Pricing', 'History'].map(link => (
                <a key={link} href={`#${link.toLowerCase()}`} className="text-[10px] font-black uppercase text-text-muted hover:text-primary transition-colors tracking-tighter">
                  {link}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer