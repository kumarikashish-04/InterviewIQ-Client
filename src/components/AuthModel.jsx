import React, { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { FaTimes } from 'react-icons/fa'
import Auth from '../pages/Auth'


const AuthModel = ({ onClose }) => {
    const { userData } = useSelector((state) => state.user)

    useEffect(() => {
        if (userData) {
            onClose()
        }
    }, [userData, onClose])

    return (
        <div className='fixed inset-0 z-[999] flex items-center justify-center bg-black/60 backdrop-blur-md px-4 animate-in fade-in duration-300'>
            <div className='relative w-full max-w-md'>
                <button 
                    onClick={onClose} 
                    className='absolute top-10 right-8 text-text-muted hover:text-text-main transition-colors z-[1000]'
                >
                    <FaTimes size={24} />
                </button>
                <Auth isModel={true} />
            </div>
        </div>
    )
}

export default AuthModel