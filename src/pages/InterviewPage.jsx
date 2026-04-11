import React, { useState } from 'react'
import Step1SetUp from '../components/Step1SetUp';
import Step2Interview from '../components/Step2Interview';
import Step3InterviewReport from '../components/Step3InterviewReport';
import Navbar from '../components/Navbar';

const InterviewPage = () => {
  const [step, setStep] = useState(1);
  const [interviewData, setInterviewData] = useState(null);

  return (
    <div className='min-h-screen bg-bg transition-colors duration-500'>
      <Navbar />
      <div className="max-w-[90%] mx-auto px-6 py-8">
        {step === 1 && (
          <Step1SetUp onStart={(data) => {
            setInterviewData(data)
            setStep(2)
          }} />
        )}

        {step === 2 && (
          <Step2Interview 
            interviewData={interviewData}
            onFinish={(report) => {
              setInterviewData(report)
              setStep(3)
            }} 
          />
        )}
        
        {step === 3 && (
          <Step3InterviewReport report={interviewData} />
        )}
      </div>
    </div>
  )
}

export default InterviewPage