import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom';
import { ServerUrl } from '../App';
import axios from "axios"
import { FaHistory } from 'react-icons/fa';
import Navbar from '../components/Navbar';
import { motion, AnimatePresence } from 'motion/react';

const InterviewHistory = () => {
    const [interviews, setInterviews] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const getInterviews = async () => {
            try {
                const result = await axios.get(
                    ServerUrl + "/api/interview/get-interview",
                    { withCredentials: true }
                );
                setInterviews(result.data.interview || []);
                setLoading(false);
            } catch (error) {
                console.error(error);
                setLoading(false);
            }
        }
        getInterviews();
    }, [])

    return (
        <div className='min-h-screen bg-bg transition-colors duration-500'>
            <Navbar />
            
            <div className='max-w-[90%] mx-auto px-6 py-12'>
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className='mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6'
                >
                    <div className="flex-1">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="p-3 bg-primary/10 text-primary rounded-2xl">
                                <FaHistory size={24} />
                            </div>
                            <h1 className='text-4xl font-black text-text-main tracking-tight'>Journey Log</h1>
                        </div>
                        <p className='text-text-muted text-lg font-medium'>Reflect on your past performance and track your growth trajectory.</p>
                    </div>
                </motion.div>

                {loading ? (
                    <div className="flex justify-center p-20">
                        <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
                    </div>
                ) : interviews.length === 0 ? (
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className='bg-surface border border-border p-16 rounded-[40px] text-center shadow-sm'
                    >
                        <div className="w-20 h-20 bg-bg rounded-full flex items-center justify-center mx-auto mb-6 text-text-muted">
                            <FaHistory size={32} />
                        </div>
                        <h3 className="text-2xl font-bold text-text-main mb-3">No History Yet</h3>
                        <p className='text-text-muted max-w-sm mx-auto mb-8 font-medium'>
                            Your interview successes will appear here. Ready to take that first step?
                        </p>
                        <button 
                            onClick={() => navigate('/interview')}
                            className="bg-primary text-white font-bold px-8 py-3.5 rounded-2xl shadow-lg shadow-primary/20 hover:opacity-90 transition-all"
                        >
                            Start First Interview
                        </button>
                    </motion.div>
                ) : (
                    <div className='grid gap-6'>
                        <AnimatePresence>
                            {interviews.map((item, index) => (
                                <motion.div 
                                    key={item._id}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                    whileHover={{ x: 10, scale: 1.01 }}
                                    onClick={() => navigate(`/report/${item._id}`)}
                                    className='bg-surface p-6 rounded-[32px] border border-border shadow-sm hover:shadow-xl 
                                    transition-all duration-300 cursor-pointer group flex flex-col md:flex-row md:items-center justify-between gap-6'
                                >
                                    <div className='flex items-center gap-6'>
                                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-lg font-black
                                            ${item.status === 'completed' ? 'bg-primary/10 text-primary' : 'bg-red-500/10 text-red-500'}`}>
                                            {item.role ? item.role.charAt(0).toUpperCase() : '?'}
                                        </div>
                                        <div>
                                            <h3 className='text-xl font-bold text-text-main group-hover:text-primary transition-colors'>
                                                {item.role || "Untitled Role"}
                                            </h3>
                                            <p className='text-text-muted text-sm font-semibold mt-1 flex items-center gap-2'>
                                                {/* <span className="uppercase tracking-wider text-[10px] bg-bg px-2 py-0.5 rounded-md border border-border">{item.experience}</span> */}
                                                <span className="text-border">|</span>
                                                <span>{item.mode} Interview</span>
                                            </p>
                                        </div>
                                    </div>

                                    <div className='flex items-center gap-8 pl-20 md:pl-0'>
                                        <div className='text-right'>
                                            <p className='text-3xl font-black text-primary'>
                                                {item.finalScore || 0}<span className="text-sm text-text-muted font-bold ml-1">/10</span>
                                            </p>
                                            <p className='text-[10px] font-black uppercase tracking-widest text-text-muted mt-1'>
                                                Performance
                                            </p>
                                        </div>
                                        <div className="hidden sm:block">
                                            <p className='text-[10px] font-bold text-text-muted uppercase tracking-tighter text-right'>Date Completed</p>
                                            <p className='text-sm font-bold text-text-main'>
                                                {new Date(item.createdAt).toLocaleDateString("en-US", {
                                                    month: "short",
                                                    day: "numeric",
                                                    year: "numeric"
                                                })}
                                            </p>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                )}
            </div>
        </div>
    )
}

export default InterviewHistory