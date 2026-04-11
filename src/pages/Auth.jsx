import React from 'react'
import {motion} from 'motion/react'
import { BsRobot } from 'react-icons/bs'
import { IoSparkles } from 'react-icons/io5'
import {FcGoogle} from 'react-icons/fc'
import { signInWithPopup } from 'firebase/auth'
import { auth ,provider} from '../utils/firebase'
import { ServerUrl } from '../App'
import axios from 'axios'

import { useDispatch } from 'react-redux'
import { setUserData } from '../redux/userSlice'


const Auth = ({ isModel = false }) => {
    const dispatch = useDispatch()
    const handleGoogleAuth = async () => {
        try {
            const response = await signInWithPopup(auth, provider)
            let User = response.user
            let name = User.displayName
            let email = User.email
            const result = await axios.post(ServerUrl + "/api/auth/google", { name, email }, {
                withCredentials: true
            })
            dispatch(setUserData(result.data))
        } catch (error) {
            console.error("Error signing in with Google:", error)
            dispatch(setUserData(null))
        }
    }

    return (
        <div className={`w-full ${isModel ? "py-4" : "min-h-[80vh] flex items-center justify-center px-6 py-20"}`}>
            <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                className={`w-full ${isModel ? "max-w-md p-8 rounded-3xl" : "max-w-xl p-10 md:p-14 rounded-[40px] shadow-2xl shadow-primary/5"}
                bg-surface border border-border flex flex-col items-center relative overflow-hidden`}
            >
                {/* Decorative background element */}
                <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/10 blur-3xl rounded-full" />
                <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-primary/5 blur-3xl rounded-full" />

                <div className='flex items-center justify-center gap-3 mb-8 relative'>
                    <motion.div 
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 1 }}
                        className='bg-primary text-white p-2.5 rounded-xl shadow-lg shadow-primary/20'
                    >
                        <BsRobot size={22}/> 
                    </motion.div>
                    <h2 className='text-xl font-bold tracking-tight text-text-main'>InterviewIQ.AI</h2>
                </div>

                <h1 className='text-3xl md:text-4xl font-extrabold text-center text-text-main leading-tight mb-6'>
                    Unlock Your Potential <br />
                    <span className='text-primary flex items-center justify-center gap-2 mt-2'>
                        <IoSparkles size={24} /> 
                        AI Smart Interview
                    </span>
                </h1>

                <p className='text-text-muted text-center text-md md:text-lg max-w-sm leading-relaxed mb-10'>
                    Elevate your career with AI-powered mock interviews and actionable insights.
                </p>

                <motion.button 
                    onClick={handleGoogleAuth}
                    whileHover={{ y: -2, shadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)' }}
                    whileTap={{ scale: 0.98 }}
                    className='w-full flex items-center justify-center gap-3 py-4 bg-text-main text-surface rounded-2xl font-bold text-lg transition-all hover:bg-primary'
                >
                    <FcGoogle size={24} />
                    Continue with Google
                </motion.button>

                {!isModel && (
                    <p className='mt-8 text-xs text-text-muted text-center'>
                        By continuing, you agree to our Terms of Service <br /> and Privacy Policy.
                    </p>
                )}
            </motion.div>
        </div>
    )
}

export default Auth