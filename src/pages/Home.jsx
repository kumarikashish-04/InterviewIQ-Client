import React, { useState } from 'react'
import Navbar from '../components/Navbar'
import { useSelector } from 'react-redux'
import { motion } from 'motion/react'
import { BsRobot, BsMic, BsClock, BsBarChart, BsFileEarmarkText } from 'react-icons/bs'
import { HiSparkles } from 'react-icons/hi'
import AuthModel from '../components/AuthModel'
import { useNavigate } from 'react-router-dom'
import evalImg from "../assets/ai-ans.png"
import hrImg from "../assets/HR.png"
import techImg from "../assets/tech.png"
import confidenceImg from "../assets/confi.png"
import creditImg from "../assets/credit.png"
import resumeImg from "../assets/resume.png"
import pdfImg from "../assets/pdf.png"
import analyticsImg from "../assets/history.png"
import Footer from '../components/Footer'

const Home = () => {
  const { userData } = useSelector((state) => state.user)
  const [showAuth, setShowAuth] = useState(false)
  const navigate = useNavigate()

  return (
    <div className='min-h-screen bg-bg flex flex-col transition-colors duration-500'>
      <Navbar />

      <div className='flex-1 px-6 py-12 md:py-24 relative overflow-hidden'>
        {/* Ambient background glows */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/10 blur-[100px] rounded-full translate-y-1/2 -translate-x-1/2" />

        <div className='max-w-[90%] mx-auto relative z-10'>
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className='flex justify-center mb-10'
          >
            <div className='bg-surface border border-border text-text-muted text-sm md:text-md px-5 py-2.5
            rounded-full flex items-center gap-3 shadow-sm'>
              <div className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/20">
                <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
              </div>
              <span className="font-medium tracking-wide">AI Powered Smart Interview Platform</span>
            </div>
          </motion.div>

          {/* Hero Content */}
          <div className='text-center mb-32'>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
              className='text-5xl md:text-7xl font-black text-text-main leading-[1.1] mb-8 tracking-tight'
            >
              Master Your Next <br />
              <span className='text-transparent bg-clip-text bg-gradient-to-r from-primary to-emerald-400'>
                Interview with AI
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className='text-text-muted max-w-2xl mx-auto text-lg md:text-xl font-medium leading-relaxed mb-12'
            >
              Experience a smarter way to practice. Get real-time AI feedback, adaptive challenges, and detailed performance reports.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className='flex flex-wrap justify-center gap-5'
            >
              <motion.button
                onClick={() => userData ? navigate("/interview") : setShowAuth(true)}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className='bg-primary text-white px-10 py-5 rounded-2xl font-bold text-lg
                shadow-[0_20px_40px_-10px_rgba(16,185,129,0.3)] hover:opacity-90 transition-all'
              >
                Start Interview Now
              </motion.button>

              <motion.button
                onClick={() => userData ? navigate("/history") : setShowAuth(true)}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className='bg-surface border border-border text-text-main px-10 py-5 rounded-2xl font-bold text-lg
                shadow-sm hover:shadow-md transition-all'
              >
                View History
              </motion.button>
            </motion.div>
          </div>

          {/* Steps Grid */}
          <div className='flex flex-col md:flex-row justify-center items-stretch gap-8 mb-40'>
            {[
              {
                icon: <BsRobot size={28} />,
                step: "01",
                title: "Setup Your Profile",
                description: "Choose your target role and expertise level for a tailored experience."
              },
              {
                icon: <BsMic size={28} />,
                step: "02",
                title: "Voice Interview",
                description: "Simulate real conditions with voice-enabled AI questioning and interaction."
              },
              {
                icon: <BsBarChart size={28} />,
                step: "03",
                title: "Deep Analytics",
                description: "Get comprehensive feedback on your technicality, confidence, and language."
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className='flex-1 bg-surface rounded-[40px] border border-border p-10 relative overflow-hidden group'
              >
                <div className="absolute top-0 right-0 p-8 text-6xl font-black text-primary/5 group-hover:text-primary/10 transition-colors">
                  {item.step}
                </div>
                <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-8">
                  {item.icon}
                </div>
                <h3 className='text-2xl font-bold text-text-main mb-4'>{item.title}</h3>
                <p className='text-text-muted leading-relaxed'>{item.description}</p>
              </motion.div>
            ))}
          </div>

          {/* Features Section */}
          <div className='mb-40'>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className='text-center mb-20'
            >
              <h2 className='text-4xl md:text-5xl font-black text-text-main mb-4'>
                Advanced AI <span className='text-primary'>Intelligence</span>
              </h2>
              <p className='text-text-muted text-lg font-medium'>Cutting-edge technology to accelerate your growth</p>
            </motion.div>

            <div className='grid md:grid-cols-2 gap-8'>
              {[
                {
                  image: evalImg,
                  icon: <BsBarChart />,
                  title: "Smart Evaluation",
                  desc: "Our neural networks analyze the semantic depth of your responses."
                },
                {
                  image: resumeImg,
                  icon: <HiSparkles />,
                  title: "Resume Sync",
                  desc: "Connect your history and let the AI generate context-aware questions."
                },
                {
                  image: analyticsImg,
                  icon: <BsClock />,
                  title: "Growth Tracking",
                  desc: "Visualize your journey with intricate progress charts and milestones."
                },
                {
                  image: pdfImg,
                  icon: <BsFileEarmarkText />,
                  title: "Insightful Reports",
                  desc: "Formal PDF certifications and improvement paths at your fingertips."
                }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className='bg-surface rounded-[32px] border border-border p-1 overflow-hidden hover:border-primary/30 transition-colors group'
                >
                  <div className='flex flex-col lg:flex-row items-center'>
                    <div className='w-full lg:w-1/2 p-4'>
                      <div className="aspect-square bg-bg rounded-[28px] flex items-center justify-center overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.title}
                          className='w-full h-full object-cover group-hover:scale-110 transition-transform duration-700'
                        />
                      </div>
                    </div>
                    <div className='w-full lg:w-1/2 p-10 lg:pl-4'>
                      <div className='w-12 h-12 bg-primary text-white rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-primary/20'>
                        {item.icon}
                      </div>
                      <h3 className='text-2xl font-bold text-text-main mb-3'>{item.title}</h3>
                      <p className='text-text-muted text-sm leading-relaxed'>{item.desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Modes Section */}
          <div className='mb-24 text-center'>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="mb-16"
            >
              <h3 className="text-primary font-bold uppercase tracking-widest text-sm mb-4">Unmatched Flexibility</h3>
              <h2 className='text-4xl md:text-5xl font-black text-text-main'>
                Multiple Interview <span className='text-primary'>Modes</span>
              </h2>
            </motion.div>

            <div className='grid md:grid-cols-2 gap-8'>
              {[
                { image: hrImg, title: "HR Practice", desc: "Sharpen your soft skills and cultural fit answers." },
                { image: techImg, title: "Tech Mastery", desc: "In-depth technical vetting from DSA to Architecture." },
                { image: confidenceImg, title: "Confidence AI", desc: "Speech pattern and emotional intelligence detection." },
                { image: creditImg, title: "Premium Credits", desc: "Scale your learning with our efficient credit system." }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -8 }}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className='bg-surface p-8 rounded-[32px] border border-border flex items-center gap-8 text-left shadow-sm'
                >
                  <div className='w-1/2'>
                    <h3 className='text-2xl font-bold text-text-main mb-3'>{item.title}</h3>
                    <p className='text-text-muted text-sm leading-relaxed'>{item.desc}</p>
                  </div>
                  <div className='w-1/2 flex justify-end'>
                    <div className="w-32 h-32 bg-bg rounded-2xl flex items-center justify-center p-4">
                      <img src={item.image} alt={item.title} className='max-w-full max-h-full object-contain' />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {showAuth && <AuthModel onClose={() => setShowAuth(false)} />}
      <Footer />
    </div>
  )
}

export default Home