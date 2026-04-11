import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom';
import { ServerUrl } from '../App';
import axios from 'axios';
import Step3InterviewReport from '../components/Step3InterviewReport';
import Navbar from '../components/Navbar';

const InterviewReport = () => {
  const { id } = useParams();
  const [report, setReport] = useState(null);

  useEffect(() => {
    const fetchReport = async () => {
      try {
        const result = await axios.get(ServerUrl + `/api/interview/report/${id}`, { withCredentials: true })
        setReport(result.data);
      } catch (error) {
        console.error("Error fetching report data:", error);
      }
    }
    fetchReport();
  }, [id])

  if (!report) {
    return (
      <div className='min-h-screen bg-bg flex items-center justify-center transition-colors duration-500'>
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
          <p className='text-text-muted font-medium'>Generating Insightful Report...</p>
        </div>
      </div>
    );
  }

  return (
    <div className='min-h-screen bg-bg transition-colors duration-500'>
      <Navbar />
      <div className="max-w-[90%] mx-auto px-6 py-8">
        <Step3InterviewReport report={report} />
      </div>
    </div>
  )
}

export default InterviewReport