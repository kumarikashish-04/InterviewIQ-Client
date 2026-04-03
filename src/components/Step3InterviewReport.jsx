import React from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import { motion } from "framer-motion";
import {
  buildStyles,
  CircularProgressbar,
} from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { useRef } from "react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const Step3InterviewReport = ({ report }) => {
  const navigate = useNavigate();

  if (!report) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Loading report...</p>
      </div>
    );
  }

  const {
    finalScore = 0,
    confidence = 0,
    communication = 0,
    correctness = 0,
    questionWiseScore = [],
  } = report;

  // Chart Data
  const questionScoreData = (questionWiseScore || []).map((score, index) => ({
    name: `Q${index + 1}`,
    score: score.score || 0,
  }));

  const reportRef = useRef();

  // Skills Data
  const skills = [
    { label: "confidence", value: confidence },
    { label: "communication", value: communication },
    { label: "correctness", value: correctness },
  ];

  // Performance Text Logic
  let performanceText = "";
  let shortTagLine = "";

  if (finalScore >= 8) {
    performanceText =
      "Excellent performance! You have a strong grasp of the material and demonstrated great confidence and communication skills.";
    shortTagLine = "Excellent";
  } else if (finalScore >= 6) {
    performanceText =
      "Good job! You have a solid understanding of the material, but there is room for improvement in certain areas.";
    shortTagLine = "Good";
  } else if (finalScore >= 4) {
    performanceText =
      "Fair performance. You have some understanding of the material, but there are significant areas that need improvement.";
    shortTagLine = "Fair";
  } else {
    performanceText =
      "Needs improvement. You struggled with the material and there are many areas that require significant work.";
    shortTagLine = "Needs Improvement";
  }

  const score = Number(finalScore);
  const percentage = (score / 10) * 100;
  

  const handleDownloadPDF = () => {
    const doc = new jsPDF();
  
    const pageWidth = doc.internal.pageSize.getWidth();
  
    // ===== HEADER =====
    doc.setFillColor(16, 185, 129); // emerald
    doc.rect(0, 0, pageWidth, 30, "F");
  
    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.setTextColor(255, 255, 255);
    doc.text("Interview Analysis Report", 14, 18);
  
    // Reset text color
    doc.setTextColor(0, 0, 0);
  
    // ===== DATE =====
    doc.setFontSize(10);
    doc.text(`Generated: ${new Date().toLocaleString()}`, pageWidth - 14, 36, {
      align: "right",
    });
  
    // ===== SUMMARY CARD =====
    doc.setDrawColor(220);
    doc.setFillColor(245, 245, 245);
    doc.roundedRect(14, 45, pageWidth - 28, 25, 3, 3, "FD");
  
    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.text("Overall Performance", 18, 55);
  
    // Dynamic score color
    let scoreColor = [239, 68, 68]; // red
    if (finalScore >= 8) scoreColor = [16, 185, 129];
    else if (finalScore >= 5) scoreColor = [245, 158, 11];
  
    doc.setTextColor(...scoreColor);
    doc.setFontSize(16);
    doc.text(`${finalScore}/10`, pageWidth - 20, 58, { align: "right" });
  
    doc.setTextColor(0, 0, 0);
  
    // ===== SKILLS SECTION =====
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.text("Skill Evaluation", 14, 85);
  
    const skillsData = [
      ["Confidence", `${confidence}/10`],
      ["Communication", `${communication}/10`],
      ["Correctness", `${correctness}/10`],
    ];
  
    autoTable(doc, {
      startY: 90,
      head: [["Skill", "Score"]],
      body: skillsData,
      theme: "grid",
      headStyles: {
        fillColor: [16, 185, 129],
        textColor: 255,
        halign: "center",
      },
      styles: {
        fontSize: 11,
        halign: "center",
      },
      alternateRowStyles: {
        fillColor: [240, 253, 244],
      },
    });
  
    // ===== QUESTION BREAKDOWN =====
    const startY = doc.lastAutoTable.finalY + 15;
  
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.text("Question Breakdown", 14, startY);
  
    const questionData = questionWiseScore.map((q, index) => [
      `Q${index + 1}`,
      `${q.score}/10`,
      q.question || "-",
      q.feedback || "-",
    ]);
  
    autoTable(doc, {
      startY: startY + 5,
      head: [["Q#", "Score", "Question", "Feedback"]],
      body: questionData,
      theme: "striped",
      headStyles: {
        fillColor: [59, 130, 246],
        textColor: 255,
        halign: "center",
      },
      styles: {
        fontSize: 9,
        cellPadding: 3,
        valign: "top",
      },
      columnStyles: {
        0: { cellWidth: 15 },
        1: { cellWidth: 20 },
        2: { cellWidth: 65 },
        3: { cellWidth: 80 },
      },
    });
  
    // ===== FOOTER =====
    const pageCount = doc.getNumberOfPages();
  
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
  
      doc.setDrawColor(200);
      doc.line(14, 285, pageWidth - 14, 285);
  
      doc.setFontSize(10);
      doc.text(
        `Page ${i} of ${pageCount}`,
        pageWidth / 2,
        290,
        { align: "center" }
      );
    }
  
    // ===== SAVE =====
    doc.save("Interview_Report.pdf");
  };

  return (
    <div
    ref={reportRef} 
    className="min-h-screen bg-gradient-to-br from-gray-50 to-green-50 py-10 px-5 sm:px-6 lg:px-10">
      
      {/* HEADER */}
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-start gap-4 flex-wrap">
          <button
            onClick={() => navigate("/history")}
            className="mt-1 p-3 rounded-full bg-white shadow hover:shadow-md transition"
          >
            <FaArrowLeft className="text-gray-600" />
          </button>

          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              Interview Analytics Dashboard
            </h1>
            <p className="text-gray-500 mt-1">
              AI Powered Interview Analytics
            </p>
          </div>
        </div>

        <button
        onClick={handleDownloadPDF}
        className="bg-emerald-600 text-white px-6 py-3 rounded-xl shadow-md hover:bg-emerald-700 transition font-semibold text-sm sm:text-base">
          Download PDF
        </button>
      </div>

      {/* MAIN GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 lg:gap-8">
        
        {/* LEFT SIDE */}
        <div className="space-y-6">

          {/* OVERALL PERFORMANCE */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-white p-6 rounded-2xl shadow-lg sm:p-8 text-center"
          >
            <h3 className="text-sm font-bold text-gray-800 mb-4 sm:text-base">
              Overall Performance
            </h3>

            <div className="relative w-28 h-28 mx-auto">
              <CircularProgressbar
                value={percentage}
                text={`${score}/10`}
                styles={buildStyles({
                  textSize: "18px",
                  pathColor: "#10b981",
                  textColor: "#ef4445",
                  trailColor: "#e5e7eb",
                })}
              />
            </div>

            <div className="mt-4">
              <p className="font-semibold text-gray-800 text-sm sm:text-base">
                {performanceText}
              </p>
              <p className="text-gray-500 mt-2 text-xs sm:text-sm">
                {shortTagLine}
              </p>
            </div>
          </motion.div>

          {/* SKILL EVALUATION */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white rounded-2xl shadow-lg p-6 sm:p-8"
          >
            <h3 className="text-lg font-bold text-gray-800 mb-10 flex items-center justify-centersm:text-base">
              Skill Evaluation
            </h3>

            {skills.map((skill) => (
              <div key={skill.label} className="mb-4">
                <div className="flex justify-between mb-1">
                  <span className="text-lg font-medium text-gray-700 capitalize">
                    {skill.label}
                  </span>
                  <span className="text-lg font-medium text-gray-700">
                    {skill.value}/10
                  </span>
                </div>

                <div className="w-full bg-gray-200 rounded-full h-5 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-emerald-400 to-emerald-600 h-5 rounded-full transition-all duration-500"
                    style={{
                      width: `${(skill.value / 10) * 100}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* RIGHT SIDE */}
        <div className="lg:col-span-2 mt-6 lg:mt-0">

          {/* CHART */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-white p-6 rounded-2xl shadow-lg sm:p-8"
          >
            <h3 className="text-sm font-bold text-gray-800 mb-4 sm:text-base">
              Performance Trend
            </h3>

            <div className="w-full h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={questionScoreData}
                  margin={{ top: 20, right: 20, left: -10, bottom: 10 }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis domain={[0, 10]} />
                  <Tooltip />
                  <Area
                    type="monotone"
                    dataKey="score"
                    stroke="#22c55e"
                    fill="#bbf7d0"
                    strokeWidth={3}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* QUESTION BREAKDOWN */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="bg-white p-6 rounded-2xl shadow-lg sm:p-8 mt-6 "
          >
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Question Breakdown
            </h3>

            <div className="space-y-4 max-h-80 overflow-y-auto pr-2">
  {questionWiseScore.map((q, index) => (
    <div key={index} className="p-4 bg-gray-50 rounded-lg">
      <div className="flex justify-between mb-2">
        <span className="font-medium text-gray-700 ">
          Question {index + 1}   
        </span>
       
        <span className="font-medium text-gray-700">
          {q.score}/10
        </span>
        
      </div>
      <p className="font-medium text-gray-700 mb-2">
             
             {q.question ? ` ${q.question}` : ""}
           </p>


      <h4 className="text-sm text-gray-700 text-bold mb-1">
        AI Feedback:
         
      </h4>
      <p className="text-sm text-gray-500">
        
         {q.feedback ? ` ${q.feedback}` : "No feedback available."}
      </p>
    </div>
  ))}
</div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Step3InterviewReport;