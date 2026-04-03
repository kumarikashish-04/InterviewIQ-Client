import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom';
import { ServerUrl } from '../App';
import axios from "axios"
import { FaArrowLeft } from 'react-icons/fa';

const InterviewHistory = () => {

    const [interview, setInterview] = useState([]); // ✅ Fix 3
    const navigate = useNavigate();

    useEffect(() => {
        const getInterviews = async () => {
            try {
                const result = await axios.get(
                    ServerUrl + "/api/interview/get-interview",
                    { withCredentials: true }
                );
                console.log(result.data);
                setInterview(result.data.interview||[]);
            }
            catch (error) {
                console.error(error);
            }
        }
        getInterviews(); // ✅ Fix 2
    }, [])

    return (
        <div
        className='min-h-screen bg-linear-to-br from-gray-50 to-emerald-50
        py-10'
        >
            <div className='w-[90vw] lg:w-[70vw] max-w-[90%] m-5'>
                <div className='mb-10 w-full flex items-start gap-4 flex-wrap'>
                    <button
                    onClick={()=>navigate("/")}
                    className='mt-1 p-3 rounded-full bg-white  shadow hover:shadow-md transition'
                    >
                        <FaArrowLeft className='text-gray-600'/>
                    </button>
                    <div 
                    >
                        <h1 className='text-3xl font-bold text-gray-800'>Interview History</h1>
                        <p className='text-gray-500 mt-5'>Track your past interview and performance reports</p>
                    </div>

                </div>
            


            {Array.isArray(interview) && interview.length ===0 ? (
            <div className='bg-white p-10 rounded-2xl shadow text-center'>
                <p className='text-gray-500'>
                    No interviews found. Start practicing to see your history here!
                </p>

            </div>)
            :
            (<div className='grid gap-6   m-5'>
                { interview.map((item, index) => (
                    
                <div key={index}
                onClick={()=>navigate(`/report/${item._id}`)}
                className='bg-white p-6 rounded-2xl shadow-md hover:shadow-xl 
                transition-all duration-300 cursor-pointer border border-gray-700 '
                >
                    <div className='flex flex-col md:flex-row md:items-center 
                    md:justify-between gap-4'>
                        <div >
                            <h3 
                            className='text-lg font-bold text-gray-800'>
                                {item.role || "Untitled Interview"}
                            </h3>
                            <p className='text-gray-500 text-sm mt-1'>
                                {item.experience || "Unknown Experience Level"} | {item.mode || "Unknown Mode"} interview
                            </p>
                            <p className='text-xs text-gray-400 mt-2'>
                                {new Date(item.createdAt).toLocaleString("en-US", {
                                    month: "short",
                                    day: "numeric",
                                    year: "numeric"
                                })}
                            </p>


                        </div>
                        <div className='flex items-center gap-6'>
                            <div className='text-right'>
                                

                                <p className='text-xl font-bold text-emerald-700
                                '>
                                    {item.finalScore||0}/10

                                </p>
                                <p className='text-xs text-gray-500 mt-1'>
                                    Overall Score
                                </p>

                            </div>
                            <span className='px-4 py-1 rounded-full text-xs font-medium'>
                                {item.status === "completed" ? (
                                    <span className='p-1 text-green-600 font-semibold bg-green-200 rounded-xl border border-green-600'>
                                          {item.status}
                                    </span>
                                ) : (
                                    <span className='p-1 text-red-600 font-semibold bg-red-200 rounded-xl border border-red-600'>
                                        {item.status}
                                    </span>
                                )}
                            </span>


                        </div>
                    </div>

                </div>
                ))
                }



            </div>)
            
            
            }
            </div>
        </div>
    )
}

export default InterviewHistory