import React, { useState } from 'react'
import { motion, AnimatePresence } from "motion/react"
import {
  FaUserTie,
  FaBriefcase,
  FaFileUpload,
  FaMicrophoneAlt,
  FaChartLine,
  FaChevronRight,
  FaShieldAlt
} from "react-icons/fa";
import { HiSparkles } from "react-icons/hi";
import axios from "axios"
import { ServerUrl } from '../App';
import { useDispatch, useSelector } from 'react-redux';
import { setUserData } from '../redux/userSlice';

const Step1SetUp = ({ onStart }) => {
  const { userData } = useSelector((state) => state.user)
  const dispatch = useDispatch();
  
  const [role, setRole] = useState("")
  const [experience, setExperience] = useState("")
  const [mode, setMode] = useState("Technical")
  const [resumeFile, setResumeFile] = useState(null)
  const [loading, setLoading] = useState(false)
  const [projects, setProjects] = useState([])
  const [skills, setSkills] = useState([])
  const [resumeText, setResumeText] = useState("")
  const [analysis, setAnalysis] = useState(false);
  const [analyzing, setAnalyzing] = useState(false)

  const handleUploadResume = async () => {
    if (!resumeFile || analyzing) return
    setAnalyzing(true)
    const formData = new FormData()
    formData.append("resume", resumeFile)

    try {
      const res = await axios.post(ServerUrl + "/api/interview/resume"
        , formData, { withCredentials: true }
      )
      setRole(res.data.role || "")
      setProjects(res.data.projects || [""])
      setSkills(res.data.skills || [])
      setResumeText(res.data.resumeText || "")
      setAnalysis(true)
      setAnalyzing(false)
      setExperience(res.data.experience || "")
    }
    catch (error) {
      console.error(error)
      setAnalyzing(false)
    }
  }

  const handleStart = async () => {
    setLoading(true);
    try {
      const result = await axios.post(ServerUrl + "/api/interview/generate-questions",
        {
          role, experience, mode, resumeText, projects, skills
        }, { withCredentials: true }
      )
      if (userData) {
        dispatch(setUserData({ ...userData, credits: result.data.creditsLeft }))
      }
      setLoading(false)
      onStart(result.data)
    }
    catch (error) {
      console.error(error)
      setLoading(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className='flex items-center justify-center py-6'
    >
      <div className='w-full max-w-[90%] bg-surface rounded-[48px] shadow-2xl border border-border grid lg:grid-cols-12 overflow-hidden transition-all duration-500'>
        
        {/* Left Side: Illustration & Branding (4/12) */}
        <div className='lg:col-span-5 relative bg-primary/5 p-12 flex flex-col justify-between overflow-hidden'>
          {/* Decorative Glows */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-primary/10 blur-[100px] rounded-full -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-48 h-48 bg-emerald-500/10 blur-[80px] rounded-full translate-x-1/3 translate-y-1/3" />
          
          <div className="relative z-10">
            <motion.div 
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="flex items-center gap-2 mb-12"
            >
              <div className="p-2.5 bg-primary text-white rounded-xl shadow-lg shadow-primary/20">
                <FaMicrophoneAlt size={20} />
              </div>
              <span className="font-black text-xl text-text-main tracking-tighter">AI ENGINE <span className="text-primary tracking-normal font-normal opacity-50">V4.0</span></span>
            </motion.div>

            <motion.h2 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className='text-5xl font-black text-text-main leading-[1.1] mb-8'
            >
              Elevate Your <br />
              <span className="text-primary italic">Potential.</span>
            </motion.h2>
            
            <motion.p 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className='text-text-muted font-medium text-lg leading-relaxed max-w-sm mb-12'
            >
              Tailor-made interview simulations powered by advanced neural architecture.
            </motion.p>
          </div>

          <div className='space-y-4 relative z-10'>
            {[
              { icon: <FaUserTie />, text: "Career Optimization" },
              { icon: <FaChartLine />, text: "Deep Performance Metrics" },
              { icon: <FaShieldAlt />, text: "Confidence Shielding" },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                className='flex items-center space-x-4 bg-surface/40 backdrop-blur-sm border border-border/40 p-4 rounded-2xl'
              >
                <div className="w-10 h-10 bg-primary/20 text-primary rounded-xl flex items-center justify-center">
                  {item.icon}
                </div>
                <span className='text-text-main font-bold text-sm'>{item.text}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right Side: Setup Interface (7/12) */}
        <div className='lg:col-span-12 xl:col-span-7 p-10 md:p-14 bg-surface'>
          <div className="flex justify-between items-center mb-12">
            <div>
              <h3 className="text-2xl font-black text-text-main tracking-tight">Configuration</h3>
              <p className="text-[10px] font-black uppercase tracking-widest text-text-muted mt-1">Interviewer Parametrics</p>
            </div>
            {userData && (
              <div className="bg-bg border border-border px-4 py-2 rounded-2xl flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="text-[10px] font-black text-text-muted">CREDITS: <span className="text-text-main">{userData.credits || 0}</span></span>
              </div>
            )}
          </div>

          <div className='space-y-8'>
            <div className="grid md:grid-cols-2 gap-8">
              <div className='relative group'>
                <label className="text-[10px] font-black uppercase tracking-widest text-text-muted mb-2 block ml-1">Target Persona</label>
                <div className="relative">
                  <FaUserTie className='absolute top-1/2 -translate-y-1/2 left-4 text-text-muted group-focus-within:text-primary transition-colors' />
                  <input
                    type="text"
                    placeholder='e.g. Lead Engineer'
                    className='w-full pl-12 pr-4 py-4 bg-bg border border-border rounded-2xl focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all font-bold placeholder:text-text-muted/30'
                    onChange={(e) => setRole(e.target.value)}
                    value={role}
                  />
                </div>
              </div>

              <div className='relative group'>
                <label className="text-[10px] font-black uppercase tracking-widest text-text-muted mb-2 block ml-1">Experience Matrix</label>
                <div className="relative">
                  <FaBriefcase className='absolute top-1/2 -translate-y-1/2 left-4 text-text-muted group-focus-within:text-primary transition-colors' />
                  <input
                    type="text"
                    placeholder='e.g. 5 Years+'
                    className='w-full pl-12 pr-4 py-4 bg-bg border border-border rounded-2xl focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all font-bold placeholder:text-text-muted/30'
                    onChange={(e) => setExperience(e.target.value)}
                    value={experience}
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="text-[10px] font-black uppercase tracking-widest text-text-muted mb-4 block ml-1">Engagement Mode</label>
              <div className="grid grid-cols-2 gap-4">
                {['Technical', 'HR'].map((m) => (
                  <button
                    key={m}
                    onClick={() => setMode(m)}
                    className={`py-4 rounded-2xl font-black text-xs tracking-widest uppercase transition-all border-2 ${
                      mode === m 
                        ? "bg-primary text-white border-primary shadow-lg shadow-primary/20" 
                        : "bg-bg border-border text-text-muted hover:border-primary/30"
                    }`}
                  >
                    {m} SESSION
                  </button>
                ))}
              </div>
            </div>

            <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent" />

            <AnimatePresence mode="wait">
              {!analysis ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  onClick={() => document.getElementById("resumeUpload").click()}
                  className='group border-2 border-dashed border-border rounded-[32px] p-10 text-center cursor-pointer hover:border-primary hover:bg-primary/5 transition-all'
                >
                  <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-500">
                    <FaFileUpload size={28} />
                  </div>
                  <input
                    type="file"
                    id="resumeUpload"
                    accept="application/pdf"
                    className='hidden'
                    onChange={(e) => setResumeFile(e.target.files[0])}
                  />
                  <h4 className='text-text-main font-black text-lg mb-2'>
                    {resumeFile ? resumeFile.name : "Analyse Resume"}
                  </h4>
                  <p className='text-text-muted text-sm font-medium'>Upload your CV (PDF) for deep persona context.</p>

                  <AnimatePresence>
                    {resumeFile && (
                      <motion.button
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleUploadResume();
                        }}
                        className='mt-8 bg-text-main text-surface px-8 py-3.5 rounded-2xl font-black text-sm tracking-tighter hover:bg-primary transition-colors flex items-center gap-2 mx-auto shadow-xl'
                      >
                        {analyzing ? (
                          <div className="w-4 h-4 border-2 border-surface/20 border-t-surface rounded-full animate-spin" />
                        ) : <HiSparkles />}
                        {analyzing ? "ANALYZING NODES..." : "OPTIMIZE PROFILE"}
                      </motion.button>
                    )}
                  </AnimatePresence>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className='bg-primary/5 border border-primary/20 rounded-[32px] p-8 space-y-6 relative'
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                       <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                       <span className='font-black text-text-main uppercase tracking-widest text-[10px]'>Contextual Results</span>
                    </div>
                    <button onClick={() => setAnalysis(false)} className="text-[10px] font-black text-primary hover:underline">RESET SYNC</button>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-8">
                    {projects.length > 0 && (
                      <div>
                        <p className='text-[10px] font-black text-text-muted uppercase tracking-widest mb-3'>Detected Milestones</p>
                        <ul className='space-y-2'>
                          {projects.slice(0, 3).map((p, i) => (
                            <li key={i} className="flex items-start gap-3 bg-surface p-3 rounded-xl border border-border/50 shadow-sm">
                              <div className="w-1.5 h-1.5 bg-primary rounded-full mt-1.5" />
                              <span className="text-xs font-bold text-text-main line-clamp-1">{p}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    
                    {skills.length > 0 && (
                      <div>
                        <p className='text-[10px] font-black text-text-muted uppercase tracking-widest mb-3'>Extracted Stack</p>
                        <div className='flex flex-wrap gap-2'>
                          {skills.slice(0, 8).map((s, i) => (
                            <span key={i} className='bg-surface border border-primary/30 px-3 py-1.5 rounded-xl text-[10px] font-black text-text-main'>
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <motion.button
              onClick={handleStart}
              disabled={!role || !experience || loading}
              whileHover={{ scale: 1.02, y: -4 }}
              whileTap={{ scale: 0.98 }}
              className='w-full disabled:opacity-50 bg-primary text-white py-6 rounded-[24px] text-lg font-black transition-all shadow-[0_20px_40px_-10px_rgba(16,185,129,0.3)] flex items-center justify-center gap-3 overflow-hidden group'
            >
              {loading ? (
                <div className="w-6 h-6 border-4 border-white/20 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  DEPLOY SIMULATION
                  <FaChevronRight className="group-hover:translate-x-2 transition-transform duration-300" />
                </>
              )}
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default Step1SetUp