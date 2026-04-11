import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { motion, AnimatePresence } from 'motion/react'
import { BsRobot, BsCoin } from 'react-icons/bs'    
import { HiOutlineLogout } from 'react-icons/hi'
import { IoSparkles } from 'react-icons/io5'
import { FaUserAstronaut } from 'react-icons/fa'
import { useNavigate } from 'react-router-dom'
import { ServerUrl } from '../App'
import axios from 'axios'
import { setUserData } from '../redux/userSlice'
import AuthModel from './AuthModel'
import ThemeToggle from './ThemeToggle'

const Navbar = () => {
    const userData = useSelector((state) => state.user)
    const [showCreditPopup, setShowCreditPopup] = useState(false) 
    const [showUserPopup, setShowUserPopup] = useState(false)
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const [showAuth, setshowAuth] = useState(false)

    const handleLogout = async () => {
        try {
            await axios.get(ServerUrl + "/api/auth/logout", { withCredentials: true })
            dispatch(setUserData(null))
            setShowUserPopup(false)
            setShowCreditPopup(false)
            navigate("/")
        } catch (error) {
            console.error("Error during logout:", error)
        }
    }   

    return (
        <div className='sticky top-0 z-[100] w-full flex justify-center px-4 pt-4 pb-2 bg-transparent'>
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
                className='w-full max-w-[92vw] bg-surface/80 backdrop-blur-xl rounded-[24px] shadow-[0_8px_32px_0_rgba(0,0,0,0.05)]
                border border-border px-6 py-3 flex justify-between items-center relative'
            >
                <div 
                    onClick={() => navigate('/')} 
                    className='flex items-center gap-3 cursor-pointer group'
                >
                    <div className='bg-primary text-white p-2 rounded-xl shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform'>
                        <BsRobot size={20}/>
                    </div>
                    <span className='font-bold text-xl tracking-tight hidden md:block bg-gradient-to-r from-text-main to-text-muted bg-clip-text text-transparent'>
                        InterviewIQ<span className='text-primary'>.AI</span>
                    </span>
                </div>

                <div className='flex items-center gap-3 md:gap-5'>
                    <ThemeToggle />
                    
                    <div className='relative'>
                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => {
                                if (!userData?.userData) {
                                    setshowAuth(true)
                                    return
                                }
                                setShowCreditPopup(!showCreditPopup)
                                setShowUserPopup(false)
                            }}
                            className='flex items-center gap-2 bg-surface border border-border text-text-main text-sm font-medium px-4 py-2.5
                            rounded-xl hover:shadow-md transition-all'
                        >
                            <BsCoin size={18} className='text-amber-500' />
                            <span>{userData?.userData?.user?.credits || 0}</span>
                        </motion.button>
                        
                        <AnimatePresence>
                            {showCreditPopup && (
                                <motion.div 
                                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                    className='absolute right-0 mt-4 w-64 bg-surface shadow-2xl border border-border rounded-2xl p-5 z-50'
                                >
                                    <p className='text-sm text-text-muted mb-4'>Need more credits to continue your interview journey?</p>
                                    <button 
                                        onClick={() => navigate('/pricing')}
                                        className='w-full bg-primary text-white font-semibold px-4 py-2.5 rounded-xl hover:opacity-90 transition shadow-lg shadow-primary/20'
                                    >
                                        Upgrade Now
                                    </button>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    <div className='relative'>
                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => { 
                                if (!userData?.userData) {
                                    setshowAuth(true)
                                    return
                                }
                                setShowUserPopup(!showUserPopup)
                                setShowCreditPopup(false)
                            }}
                            className='flex items-center justify-center w-11 h-11 bg-text-main text-surface rounded-xl hover:bg-primary transition-colors'
                        >
                            {userData?.userData?.user?.name ? (
                                <span className='font-bold'>{userData.userData.user.name.charAt(0).toUpperCase()}</span>
                            ) : (
                                <FaUserAstronaut size={18} />
                            )}
                        </motion.button>

                        <AnimatePresence>
                            {showUserPopup && (
                                <motion.div 
                                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                    className='absolute right-0 mt-4 w-56 bg-surface shadow-2xl border border-border rounded-2xl p-4 z-50 overflow-hidden'
                                >
                                    <div className='px-2 py-3 border-b border-border/50 mb-2'>
                                        <p className='text-xs text-text-muted font-medium uppercase tracking-wider'>Account</p>
                                        <p className='text-sm font-bold text-text-main truncate'>{userData?.userData?.user?.name}</p>
                                    </div>
                                    
                                    <button onClick={() => navigate('/history')}
                                        className='w-full text-left text-sm font-medium px-2 py-2.5 rounded-lg hover:bg-primary/10 hover:text-primary transition-colors text-text-main'>
                                        Interview History
                                    </button>
                                    
                                    <button onClick={handleLogout}
                                        className='w-full text-left text-sm font-medium px-2 py-2.5 rounded-lg hover:bg-red-500/10 text-red-500 transition-colors flex items-center gap-2 mt-1'>
                                        <HiOutlineLogout size={16} />
                                        Sign Out
                                    </button>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </motion.div>
            {showAuth && <AuthModel onClose={() => setshowAuth(false)}/>}
        </div>
    )
}

export default Navbar