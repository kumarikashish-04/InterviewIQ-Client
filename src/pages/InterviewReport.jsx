import React from 'react'
import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { ServerUrl } from '../App';
import axios from 'axios';
import { useEffect } from 'react';
import Step3InterviewReport from '../components/Step3InterviewReport';

const InterviewReport = () => {

  const {id}=useParams();
  const [report ,setReport]=useState(null);
  useEffect(()=>{
    const fetchReport=async()=>{
      try{
        const result=await axios.get(ServerUrl+`/api/interview/report/${id}`,{withCredentials:true})
        console.log(result.data);
        setReport(result.data);

      }
      catch(error){
        console.error("Error fetching report data:", error);
    }
  }
  fetchReport();
  },[id])




  if(!report){
    return (
      <div className='min-h-screen flex items-center justify-center'>
        <p className='text-gray-500'>Loading report...</p>
      </div>
    );
  }
  return(
    <Step3InterviewReport report={report}/>
  )
}

export default InterviewReport