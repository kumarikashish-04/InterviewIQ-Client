import React from 'react'
import Navbar from '../components/Navbar'
import { useSelector } from 'react-redux'
import {motion} from 'framer-motion'
import { BsRobot,BsMic,BsClock,BsBarChart,BsFileEarmarkText } from 'react-icons/bs'
import { HiSparkles } from 'react-icons/hi'
import AuthModel from '../components/AuthModel'
import {  useNavigate } from 'react-router-dom'
import { useState } from 'react'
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
  const {userData} = useSelector((state) => state.user) 
  const [showAuth,setShowAuth] = useState(false)
  const navigate=useNavigate()
  return (
    <div className='min-h-screen bg-[#f3f3f3] flex flex-col'> 
    <Navbar />
    <div className='flex-1 px-6 py-20'>
      <div className='max-w-6xl mx-auto'>
      <div className='flex justify-center mb-6'>
        <div className='bg-gray-100 text-gray-600 text-lg px-4 py-2
        rounded-full flex items-center gap-2'>
          <HiSparkles size={20} className='bg-green-50 text-green-600' />
          AI Powered Smart Interview Platform
        </div>

      </div>
      <div className='text-center mb-28'>
          <motion.h1 
          initial={{opacity:0 ,y:-40 }}
          animate={{opacity:1 }}
          transition={{duration:0.6}}
          className='text-4xl pt-8 md:text-4xl font-bold 
           leading-tight max-w-3xl mx-auto ' 
          >
            Practice Interviews with 
            <span className='relative inline-block'>
            <span  className='text-transparent 
            bg-clip-text bg-gradient-to-r
             from-green-400 to-blue-500 px-5 py-1 rounded-full'>
                AI-Powered Feedback
            </span>
            </span>
          </motion.h1>
          <motion.p
          initial={{opacity:0 }}
          animate={{opacity:1 }}
          transition={{duration:0.8}}
          className='text-gray-500  max-w-2xl mx-auto text-lg
          '
          >
Practice smarter with role-based mock 
interviews featuring real-time AI feedback, 
adaptive questions, and detailed performance insights—helping you improve faster
 and confidently ace your next interview.  
         </motion.p>


         <div
         className='flex flex-wrap justify-center gap-4 mt-10'
         >
          <motion.button
          onClick={()=>{
            if(!userData){
              setShowAuth(true)
              return;
            }
            navigate("/interview")
            }}
          whileHover={{opacity:0.9,scale:1.03}}
          whileTap={{opacity:1,scale:0.98}}
          className='bg-black text-white px-10 py-3 rounded-full
          hover:opacity-90 transition shadow-md'
          >
            Start Interview
          </motion.button>
          <motion.button
          onClick={()=>{
            if(!userData){
              setShowAuth(true)
              return;
            }
            navigate("/history")
            }}
          whileHover={{opacity:0.9,scale:1.03}}
          whileTap={{opacity:1,scale:0.98}}
          className='border-gray-300 border
          px-10 py-3 rounded-full hover:bg-gray-100 transition shadow-md  '
          >
            View History
          </motion.button>
         </div>
        </div>

        <div className='flex flex-col md:flex-row justify-center
        items-center gap-10 mb-28'>
           {
            [
              {
                icon: <BsRobot size={24}/>,
                step:"Step 1",
                title:"Role & Experience Selection",
                description:"Choose your interview role and experience level to get personalized questions and feedback."
              },
              {
                icon:<BsMic size={24}/>,
                step:"Step 2",
                title:"Smart Voice Interview",
                description:"Engage in a realistic mock interview with AI-generated questions and real-time feedback."
              },
              {
                icon:<BsBarChart size={24}/>,
                step:"Step 3",
                title:"Time Based Simulation",
                description:"Receive detailed performance insights, including strengths, weaknesses, and improvement suggestions."
              }
            ].map((items,index)=>(
              <motion.div key={index}
              initial={{opacity:0,y:60}}
              whileHover={{rotate:0,scale:1.06}}
              transition={{duration:0.6+index*0.2}}
              whileInView={{opacity:1,y:0}}
              className={`
                relative bg-white rounded-3xl border-2 border-green-100
              hover:border-green-500 p-10 w-80 max-w-[90%] shadow-md
              hover:shadow-2xl
              transition-all duration-300
              ${index===0?"rotate-[-3deg]":""}
              ${index===1?"rotate-[3deg] md:-mt-6 shadow-xl":""}
              ${index===2?"rotate-[-3deg]":""}
                `}>
                  <div className='absolute -top-8 left-1/2 -translate-x-1/2
                  bg-white border-green-500 text-green-600 w-16
                  h-16 rounded-2xl flex items-center justify-center shadow-lg
                  '>{items.icon}</div>
                  <div className='pt-10 text-center'
                  >
                    <div className='text-xs text-green-600 font-semibold
                    mb-2 tracking-wider'>
                      {items.step}
                    </div>
                    <h3 className='font-semibold mb-3 text-lg'>
                      {items.title}
                    </h3>
                    <p className='text-sm text-gray-500 loading-relaxed'>
                      {items.description}
                    </p>
                  </div>
                </motion.div>
            ))
           }
        </div>

        <div className='mb-32'>
           <motion.h2
           initial={{opacity:0,y:20}}
           whileInView={{opacity:1,y:0}}
           transition={{duration:0.6}}
           className='text-4xl font-semibold text-center mt-15 mb-16'
           >
            Advanced AI{"  "}
            <span className='text-green-600'>Capabilites</span>
           </motion.h2>
           <div className='grid md:grid-cols-2 gap-10'>
            {
              [
                {
                  image:evalImg,
                  icon:<BsBarChart size={20}/>,
                  title:"AI Answer Evaluation",
                  desc:"Scores communication technical accuracy and confidence."
                },
                
               
               
                {
                  image: resumeImg,
                  icon: <HiSparkles size={20} />,
                  title: "Resume-Based Questions",
                  desc: "AI generates interview questions based on your resume.",
                },
                {
                  image: analyticsImg,
                  icon: <BsClock size={20} />,
                  title: "Performance Analytics",
                  desc: "Track progress with detailed analytics and improvement tips.",
                },
                {
                  image: pdfImg,
                  icon: <BsFileEarmarkText size={20} />,
                  title: "PDF Report Generation",
                  desc: "Download detailed interview reports with scores, feedback, and improvement suggestions.",
                }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 ,delay:index * 0.1 }}
                  whileHover={{scale:1.02}}
                  className='bg-white rounded-3xl shadow-sm hover:shadow-xl p-8 transition-all'
                >
                  <div className='flex flex-col md:flex-row items-center gap-8'>

                    <div  className='w-full md:1/2 flex justify-center'>
                    <img
                    src={item.image}
                    alt={item.title}
                    className='w-full h-auto object-contain max-h-64'
                  />

                    </div>
                    <div className='w-full md:w-1/2'>
                    <div className='bg-green-50 text-green-600
                    w-12 h-12 rounded-xl flex items-center justify-center mb-6
                    '>
                      {item.icon}

                    </div>
                    <h3 className='font-semibold mb-3 text-xl'>{item.title}</h3>
                    <p className='text-gray-500 text-sm leading-relaxed'>{item.desc}</p>
                    </div>
                  </div>
                  
          
                  
                </motion.div>
              ))
            }
           </div>
        </div>
        <div className='mb-32'>
           <motion.h2
           initial={{opacity:0,y:20}}
           whileInView={{opacity:1,y:0}}
           transition={{duration:0.6}}
           className='text-4xl font-semibold text-center mt-15 mb-16'
           >
            Multiple Interview {"  "}
            <span className='text-green-600'>Modes</span>
           </motion.h2>
           <div className='grid md:grid-cols-2 gap-10'>
            {
              [
                
                {
                  image: hrImg,
                  icon: <BsRobot size={20} />,
                  title: "HR Interview Practice",
                  desc: "Practice HR questions with realistic AI-generated scenarios.",
                },
                {
                  image: techImg,
                  icon: <BsFileEarmarkText size={20} />,
                  title: "Technical Interview Prep",
                  desc: "Get role-specific technical questions and detailed feedback.",
                },
                {
                  image: confidenceImg,
                  icon: <BsMic size={20} />,
                  title: "Voice & Confidence Analysis",
                  desc: "Analyze tone, clarity, and speaking confidence in real time.",
                },
                {
                  image: creditImg,
                  icon: <HiSparkles size={20} />,
                  title: "Credit-Based System",
                  desc: "Use credits to start interviews, unlock advanced features, and track your usage efficiently.",
                }
               
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 ,delay:index * 0.1 }}
                  whileHover={{scale:1.02}}
                  className='bg-white rounded-3xl shadow-sm hover:shadow-xl p-8 transition-all'
                >
                  <div className='flex justify-between items-center gap-6'>

                    <div className='w-1/2'>
                    <h3 className='font-semibold text-xl mb-3.5'>
                      {item.title}
                    </h3>
                    <p className='text-gray-500 text-sm leading-relaxed'>
                      {item.desc}
                    </p>
                    </div>
                    <div className='w-1/2 flex justify-end'>
                    <img 
                    src={item.image}
                    alt={item.title}
                    className='w-28 h-28 object-contain'
                    ></img>
                    </div>

                    
                  </div>
                  
          
                  
                </motion.div>
              ))
            }
           </div>
        </div>
        </div>
    </div>
    {showAuth && <AuthModel onClose={()=>setShowAuth(false)}/>}
      <Footer/>
  </div>
  )
}

export default Home