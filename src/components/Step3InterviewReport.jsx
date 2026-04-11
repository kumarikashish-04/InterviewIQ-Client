import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft, FaDownload, FaChartLine, FaCheckCircle, FaExclamationTriangle, FaRobot, FaQuoteLeft, FaTrophy, FaLightbulb, FaBrain, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { motion, AnimatePresence } from "motion/react";
import { buildStyles, CircularProgressbar } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import { ResponsiveContainer, AreaChart, Area, CartesianGrid, Tooltip, XAxis, YAxis } from "recharts";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const Step3InterviewReport = ({ report }) => {
  const navigate = useNavigate();
  const [activeMetricIndex, setActiveMetricIndex] = useState(0);
  const [activeQuestionIndex, setActiveQuestionIndex] = useState(0);

  if (!report) {
    return (
      <div className="flex items-center justify-center p-20 w-full h-full">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  const { finalScore = 0, confidence = 0, communication = 0, correctness = 0, questionWiseScore = [] } = report;

  const questionScoreData = (questionWiseScore || []).map((score, index) => ({
    name: `Q${index + 1}`,
    score: score.score || 0,
  }));

  const metrics = [
    { label: "Confidence", value: confidence, color: "#10b981", icon: <FaCheckCircle size={20} /> },
    { label: "Communication", value: communication, color: "#3b82f6", icon: <FaQuoteLeft size={20} /> },
    { label: "Technicality", value: correctness, color: "#8b5cf6", icon: <FaLightbulb size={20} /> },
  ];

  let status = {
    label: "Developing",
    desc: "Refine your technical articulation to bridge the remaining gaps.",
    theme: "text-amber-500", bg: "bg-amber-500/10", border: "border-amber-500/20",
    icon: <FaExclamationTriangle className="text-amber-500" size={18} />
  };
  if (finalScore >= 8) {
    status = { label: "Expert Level", desc: "Outstanding performance with exceptional technical depth.", theme: "text-primary", bg: "bg-primary/10", border: "border-primary/20", icon: <FaTrophy className="text-primary" size={18} /> };
  } else if (finalScore >= 6) {
    status = { label: "Professional", desc: "Clear communication and mostly accurate answers.", theme: "text-blue-500", bg: "bg-blue-500/10", border: "border-blue-500/20", icon: <FaCheckCircle className="text-blue-500" size={18} /> };
  }

  const handleDownloadPDF = () => {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    doc.setFillColor(16, 185, 129); doc.rect(0, 0, pageWidth, 40, "F");
    doc.setFont("helvetica", "bold"); doc.setFontSize(22); doc.setTextColor(255, 255, 255);
    doc.text("Interview Intelligence Report", 14, 25);
    doc.setTextColor(0, 0, 0); doc.setFontSize(10);
    doc.text(`DATE: ${new Date().toLocaleDateString()}`, pageWidth - 14, 50, { align: "right" });
    autoTable(doc, { startY: 60, head: [["Metric", "Score", "Rating"]], body: metrics.map(s => [s.label, `${s.value}/10`, s.value >= 8 ? "Superior" : "Solid"]), headStyles: { fillColor: [16, 185, 129] } });
    autoTable(doc, { startY: doc.lastAutoTable.finalY + 15, head: [["Question", "Score", "Feedback"]], body: questionWiseScore.map((q, i) => [`Q${i + 1}: ${q.question?.substring(0, 35)}...`, `${q.score}/10`, q.feedback]), columnStyles: { 0: { cellWidth: 40 }, 1: { cellWidth: 20 }, 2: { cellWidth: 130 } } });
    doc.save("InterviewReport.pdf");
  };

  const nextMetric = () => setActiveMetricIndex((p) => (p + 1) % metrics.length);
  const prevMetric = () => setActiveMetricIndex((p) => (p - 1 + metrics.length) % metrics.length);
  const nextQuestion = () => setActiveQuestionIndex((p) => (p + 1) % questionWiseScore.length);
  const prevQuestion = () => setActiveQuestionIndex((p) => (p - 1 + questionWiseScore.length) % questionWiseScore.length);

  const currentMetric = metrics[activeMetricIndex];
  const currentQuestion = questionWiseScore[activeQuestionIndex];

  return (
    <div className="flex flex-col h-full overflow-hidden font-medium">
      {/* ─── HEADER ─── */}
      <div className="flex items-center justify-between mb-6 shrink-0">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate("/history")}
            className="w-11 h-11 flex items-center justify-center bg-surface border border-border rounded-2xl text-text-main hover:bg-bg transition-colors shadow-sm"
          >
            <FaArrowLeft size={18} />
          </button>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary mb-0.5">Session Analytics</p>
            <h1 className="text-2xl font-bold text-text-main tracking-tight leading-none">
              Interview <span className="text-primary italic">Report</span>
            </h1>
          </div>
        </div>
        <button
          onClick={handleDownloadPDF}
          className="flex items-center gap-2 bg-primary text-white px-6 py-2.5 rounded-xl font-bold text-xs tracking-widest uppercase hover:opacity-90 shadow-lg shadow-primary/20 transition-all hover:scale-105"
        >
          <FaDownload size={12} />
          Download PDF
        </button>
      </div>

      {/* ─── GRID ─── */}
      <div className="flex-1 grid grid-cols-12 grid-rows-2 gap-5 min-h-0 overflow-hidden pb-3">

        {/* ── TOP LEFT: Score Profile ── */}
        <div className="col-span-4 row-span-1 flex flex-col min-h-0">
          <div className="bg-surface border border-border rounded-3xl p-6 shadow-sm flex flex-col items-center justify-center flex-1 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
            <p className="text-xs font-bold uppercase tracking-widest text-text-muted mb-5">Score Profile</p>
            <div className="w-32 h-32 mb-5">
              <CircularProgressbar
                value={(finalScore / 10) * 100}
                text={`${finalScore}`}
                styles={buildStyles({ pathColor: "#10b981", textColor: "var(--text-main)", trailColor: "var(--bg-color)", textSize: "30px" })}
              />
            </div>
            <div className={`w-full p-4 rounded-2xl border ${status.border} ${status.bg} text-center`}>
              <div className="flex items-center justify-center gap-2 mb-1.5">
                {status.icon}
                <p className={`text-sm font-bold uppercase ${status.theme}`}>{status.label}</p>
              </div>
              <p className="text-xs font-medium text-text-main/80 leading-relaxed italic">"{status.desc}"</p>
            </div>
          </div>
        </div>

        {/* ── TOP RIGHT: Pulse Chart ── */}
        <div className="col-span-8 row-span-1 flex flex-col min-h-0">
          <div className="bg-surface border border-border rounded-3xl p-6 shadow-sm flex-1 relative overflow-hidden">
            {/* Ambient glow overlay */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-72 h-20 bg-primary/10 blur-3xl rounded-full pointer-events-none" />

            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-primary/10 text-primary rounded-xl"><FaChartLine size={16} /></div>
                <div>
                  <h3 className="text-sm font-bold text-text-main tracking-wide">Performance Pulse</h3>
                  <p className="text-xs text-text-muted font-medium">Score trend across all questions</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-0.5 rounded-full bg-primary" />
                  <span className="text-[10px] font-bold text-text-muted">YOUR SCORE</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse" />
                  <span className="text-[10px] font-bold text-text-muted uppercase tracking-wide">Live</span>
                </div>
              </div>
            </div>

            <div className="w-full" style={{ height: "170px" }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={questionScoreData} margin={{ top: 8, right: 16, left: 8, bottom: 0 }}>
                  <defs>
                    <linearGradient id="pulseGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%"  stopColor="#10b981" stopOpacity={0.7} />
                      <stop offset="60%" stopColor="#10b981" stopOpacity={0.2} />
                      <stop offset="100%" stopColor="#10b981" stopOpacity={0}  />
                    </linearGradient>
                    <filter id="glow">
                      <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                      <feMerge>
                        <feMergeNode in="coloredBlur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="var(--border-color)" opacity={0.5} />

                  <XAxis
                    dataKey="name"
                    axisLine={{ stroke: 'var(--border-color)', strokeWidth: 1 }}
                    tickLine={{ stroke: 'var(--border-color)', strokeWidth: 1 }}
                    tick={{ fill: 'var(--text-muted)', fontSize: 11, fontWeight: '700' }}
                    dy={6}
                  />

                  <YAxis
                    domain={[0, 10]}
                    ticks={[0, 2, 4, 6, 8, 10]}
                    axisLine={{ stroke: 'var(--border-color)', strokeWidth: 1 }}
                    tickLine={false}
                    tick={{ fill: 'var(--text-muted)', fontSize: 10, fontWeight: '600' }}
                    dx={-4}
                    width={20}
                  />

                  <Tooltip
                    contentStyle={{
                      fontSize: "13px",
                      borderRadius: "14px",
                      border: "1px solid var(--border-color)",
                      background: "var(--surface-color)",
                      boxShadow: "0 12px 32px rgba(0,0,0,0.15)",
                      fontWeight: "700",
                      padding: "10px 16px",
                    }}
                    itemStyle={{ color: "#10b981" }}
                    cursor={{ stroke: '#10b981', strokeWidth: 1, strokeDasharray: '4 4' }}
                  />

                  <Area
                    type="monotone"
                    dataKey="score"
                    stroke="#10b981"
                    strokeWidth={4}
                    fillOpacity={1}
                    fill="url(#pulseGrad)"
                    filter="url(#glow)"
                    dot={{ r: 6, fill: '#10b981', strokeWidth: 3, stroke: 'var(--surface-color)', filter: 'url(#glow)' }}
                    activeDot={{ r: 9, fill: '#10b981', strokeWidth: 3, stroke: 'var(--surface-color)' }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* ── BOTTOM LEFT: Metric Carousel ── */}
        <div className="col-span-4 row-span-1 flex flex-col min-h-0">
          <div className="bg-surface border border-border rounded-3xl p-6 shadow-sm flex-1 flex flex-col">
            {/* Header with arrows */}
            <div className="flex items-center justify-between mb-5 shrink-0">
              <button onClick={prevMetric} className="w-8 h-8 flex items-center justify-center rounded-xl bg-bg border border-border text-text-muted hover:text-primary hover:border-primary/30 transition-all">
                <FaChevronLeft size={11} />
              </button>
              <p className="text-xs font-bold uppercase tracking-widest text-text-muted">Analytic Stats</p>
              <button onClick={nextMetric} className="w-8 h-8 flex items-center justify-center rounded-xl bg-bg border border-border text-text-muted hover:text-primary hover:border-primary/30 transition-all">
                <FaChevronRight size={11} />
              </button>
            </div>

            {/* Dot indicator */}
            <div className="flex justify-center gap-1.5 mb-5 shrink-0">
              {metrics.map((_, i) => (
                <button key={i} onClick={() => setActiveMetricIndex(i)} className={`rounded-full transition-all ${i === activeMetricIndex ? "w-5 h-2 bg-primary" : "w-2 h-2 bg-border"}`} />
              ))}
            </div>

            {/* Metric Content */}
            <div className="flex-1 flex flex-col items-center justify-center overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMetricIndex}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.25 }}
                  className="flex flex-col items-center w-full"
                >
                  <div className="w-16 h-16 rounded-3xl flex items-center justify-center mb-4 shadow-sm" style={{ backgroundColor: `${currentMetric.color}18` }}>
                    <span style={{ color: currentMetric.color }}>{currentMetric.icon}</span>
                  </div>
                  <p className="text-base font-bold text-text-main mb-2 uppercase tracking-wide">{currentMetric.label}</p>
                  <p className="text-4xl font-black mb-1" style={{ color: currentMetric.color }}>{currentMetric.value}</p>
                  <p className="text-xs text-text-muted font-medium mb-5">out of 10</p>
                  <div className="w-full h-2.5 bg-bg rounded-full overflow-hidden border border-border/20">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(currentMetric.value / 10) * 100}%` }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: currentMetric.color }}
                    />
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* ── BOTTOM RIGHT: Question Carousel ── */}
        <div className="col-span-8 row-span-1 flex flex-col min-h-0">
          <div className="border border-border rounded-3xl flex-1 overflow-hidden flex flex-col bg-surface shadow-sm">

            {/* ── Premium Header Bar ── */}
            <div className="relative px-6 py-4 shrink-0 overflow-hidden" style={{ background: 'linear-gradient(135deg, var(--primary-color)15, var(--bg-color)80)' }}>
              <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent pointer-events-none" />
              <div className="flex items-center justify-between relative z-10">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-2xl bg-primary/20 border border-primary/30 flex items-center justify-center shadow-inner">
                    <FaBrain className="text-primary" size={15} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-text-main">Response Insights</h3>
                    <p className="text-[10px] text-text-muted font-medium">AI-powered evaluation per question</p>
                  </div>
                </div>
                {/* Arrow navigation */}
                <div className="flex items-center gap-2">
                  <button onClick={prevQuestion} className="w-8 h-8 flex items-center justify-center rounded-xl bg-surface/80 border border-border text-text-muted hover:text-primary hover:border-primary/40 hover:shadow-md transition-all">
                    <FaChevronLeft size={11} />
                  </button>
                  <span className="text-xs font-bold text-text-main bg-surface/60 px-3 py-1 rounded-lg border border-border">
                    {activeQuestionIndex + 1} <span className="text-text-muted font-medium">/ {questionWiseScore.length}</span>
                  </span>
                  <button onClick={nextQuestion} className="w-8 h-8 flex items-center justify-center rounded-xl bg-surface/80 border border-border text-text-muted hover:text-primary hover:border-primary/40 hover:shadow-md transition-all">
                    <FaChevronRight size={11} />
                  </button>
                </div>
              </div>
              {/* Progress Track */}
              <div className="mt-3 h-1 w-full bg-border/30 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-primary rounded-full"
                  animate={{ width: `${((activeQuestionIndex + 1) / questionWiseScore.length) * 100}%` }}
                  transition={{ duration: 0.4 }}
                />
              </div>
            </div>

            {/* ── Question Card Area ── */}
            <div className="flex-1 p-4 min-h-0">
              <AnimatePresence mode="wait">
                {currentQuestion && (
                  <motion.div
                    key={activeQuestionIndex}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -30 }}
                    transition={{ duration: 0.22 }}
                    className="h-full flex flex-col gap-4 relative"
                  >
                    {/* Score pill */}
                    <div className="flex items-center gap-3 shrink-0">
                      <div className="flex items-center gap-2 bg-primary/10 border border-primary/20 px-4 py-1.5 rounded-full">
                        <span className="w-2 h-2 rounded-full bg-primary" />
                        <span className="text-xs font-bold text-primary uppercase tracking-wide">Question {activeQuestionIndex + 1}</span>
                      </div>
                      <div className="h-px flex-1 bg-border/30" />
                      {/* Score badge */}
                      <div className="relative">
                        <div className={`text-sm font-black px-4 py-1 rounded-xl border ${
                          currentQuestion.score >= 8 ? 'bg-primary/10 border-primary/30 text-primary' :
                          currentQuestion.score >= 6 ? 'bg-blue-500/10 border-blue-500/30 text-blue-500' :
                          'bg-amber-500/10 border-amber-500/30 text-amber-500'
                        }`}>
                          {currentQuestion.score} / 10
                        </div>
                      </div>
                    </div>

                    {/* Scrollable content */}
                    <div className="flex-1 overflow-y-auto custom-scrollbar space-y-4 pr-1">
                      {/* Question as pull-quote */}
                      <div className="relative pl-5 border-l-4 border-primary/40">
                        <FaQuoteLeft className="absolute -left-1 -top-1 text-primary/20" size={20} />
                        <h4 className="text-sm font-bold text-text-main leading-relaxed">
                          {currentQuestion.question}
                        </h4>
                      </div>

                      {/* AI Feedback block */}
                      <div className="relative rounded-2xl overflow-hidden border border-border/60">
                        {/* Top accent */}
                        <div className="h-1 bg-gradient-to-r from-primary via-blue-500 to-purple-500" />
                        <div className="p-4 bg-bg/30">
                          <div className="flex items-center gap-2.5 mb-3">
                            <div className="w-7 h-7 rounded-xl bg-primary/15 border border-primary/20 flex items-center justify-center">
                              <FaRobot className="text-primary" size={12} />
                            </div>
                            <p className="text-[10px] font-bold text-primary uppercase tracking-widest">AI Evaluation</p>
                          </div>
                          <p className="text-sm font-medium text-text-main/85 leading-relaxed italic">
                            "{currentQuestion.feedback || "No feedback available for this segment."}"
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Bottom nav */}
                    <div className="flex justify-between shrink-0 pt-2 border-t border-border/30">
                      <button
                        onClick={prevQuestion}
                        disabled={activeQuestionIndex === 0}
                        className="flex items-center gap-2 text-xs font-bold text-text-muted hover:text-primary disabled:opacity-25 transition-colors"
                      >
                        <FaChevronLeft size={10} /> Previous
                      </button>
                      <button
                        onClick={nextQuestion}
                        disabled={activeQuestionIndex === questionWiseScore.length - 1}
                        className="flex items-center gap-2 text-xs font-bold text-text-muted hover:text-primary disabled:opacity-25 transition-colors"
                      >
                        Next <FaChevronRight size={10} />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

      </div>

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: var(--border-color); border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: var(--primary-color); }
      `}</style>
    </div>
  );
};

export default Step3InterviewReport;