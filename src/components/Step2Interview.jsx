import React, { useState, useRef, useEffect } from "react";
import femaleVideo from "../assets/Videos/female-ai.mp4";
import maleVideo from "../assets/Videos/male-ai.mp4";
import { Timer } from "./Timer";
import axios from "axios";
import { ServerUrl } from "../App";
import { motion, AnimatePresence } from "motion/react";
import { FaMicrophone, FaMicrophoneSlash, FaRobot, FaUserCircle } from "react-icons/fa";
import { BsArrowRight } from "react-icons/bs";

const Step2Interview = ({ interviewData, onFinish }) => {
  const { interviewId, questions, userName } = interviewData;

  const [isIntroPhase, setIsIntroPhase] = useState(true);
  const [isMicOn, setIsMicOn] = useState(true);
  const isMicOnRef = useRef(true);
  const recognitionRef = useRef(null);
  const isRecognitionRunningRef = useRef(false);
  const [isAIPlaying, setIsAIPlaying] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState("");
  const [timeLeft, setTimeLeft] = useState(questions[0]?.timeLimit || 60);
  const [selectedVoice, setSelectedVoice] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [voiceGender, setVoiceGender] = useState("female");
  const [subtitle, setSubtitle] = useState("");

  const answerRef = useRef(answer);
  const currentIndexRef = useRef(currentIndex);
  const feedbackRef = useRef(feedback);
  const isSubmittingRef = useRef(isSubmitting);
  const timeLimitRef = useRef(questions[0]?.timeLimit || 60);

  useEffect(() => { answerRef.current = answer; }, [answer]);
  useEffect(() => { currentIndexRef.current = currentIndex; }, [currentIndex]);
  useEffect(() => { feedbackRef.current = feedback; }, [feedback]);
  useEffect(() => { isSubmittingRef.current = isSubmitting; }, [isSubmitting]);

  const videoRef = useRef(null);
  const currentQuestion = questions[currentIndex];

  const startMic = () => {
    if (recognitionRef.current && !isRecognitionRunningRef.current && !isAIPlaying) {
      try {
        recognitionRef.current.start();
        isRecognitionRunningRef.current = true;
      } catch (error) {
        console.error("startMic error:", error);
        isRecognitionRunningRef.current = false;
      }
    }
  };

  const stopMic = () => {
    if (recognitionRef.current && isRecognitionRunningRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (error) {
        console.error("stopMic error:", error);
      }
      isRecognitionRunningRef.current = false;
    }
  };

  const toggleMic = () => {
    const newVal = !isMicOnRef.current;
    isMicOnRef.current = newVal;
    setIsMicOn(newVal);
    if (newVal) startMic();
    else stopMic();
  };

  useEffect(() => {
    const loadVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      if (!voices.length) return;
      const femaleNames = ["Microsoft Zira - English (United States)", "Google UK English Female", "Microsoft Heera - English (India)", "Samantha"];
      const maleNames = ["Microsoft David - English (United States)", "Google UK English Male", "Microsoft Ravi - English (India)", "Microsoft Mark - English (United States)"];
      
      const preferred = voiceGender === "male" ? maleNames : femaleNames;
      const voice = preferred.map(n => voices.find(v => v.name === n)).find(Boolean) || voices[0];
      setSelectedVoice(voice);
    };
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }, [voiceGender]);

  const videoSource = voiceGender === "male" ? maleVideo : femaleVideo;

  const speakText = (text) => {
    return new Promise((resolve) => {
      if (!window.speechSynthesis || !selectedVoice) { resolve(); return; }
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text.replace(/,/g, ", ...").replace(/\./g, ". ..."));
      utterance.voice = selectedVoice;
      utterance.rate = 0.95;
      utterance.pitch = 1;
      utterance.onstart = () => { setIsAIPlaying(true); stopMic(); videoRef.current?.play(); };
      utterance.onend = () => {
        videoRef.current?.pause();
        if (videoRef.current) videoRef.current.currentTime = 0;
        setIsAIPlaying(false);
        if (isMicOnRef.current) startMic();
        setTimeout(() => { setSubtitle(""); resolve(); }, 300);
      };
      setSubtitle(text);
      window.speechSynthesis.speak(utterance);
    });
  };

  useEffect(() => {
    if (!selectedVoice || !isIntroPhase) return;
    const runIntro = async () => {
      await speakText(`Hi ${userName}, I'm your AI interviewer. Today we'll explore your expertise through a series of tactical questions.`);
      await speakText("Answer clearly and naturally. Let's begin our session.");
      setIsIntroPhase(false);
    };
    runIntro();
  }, [selectedVoice]);

  useEffect(() => {
    if (!selectedVoice || isIntroPhase || !currentQuestion) return;
    const askQuestion = async () => {
      await new Promise(r => setTimeout(r, 1000));
      await speakText(currentQuestion.question);
    };
    askQuestion();
  }, [currentIndex, isIntroPhase, selectedVoice]);

  useEffect(() => {
    if (isIntroPhase || !currentQuestion || isSubmitting || isAIPlaying || feedback) return;
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) { clearInterval(timer); return 0; }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isIntroPhase, currentIndex, isSubmitting, isAIPlaying, feedback]);

  useEffect(() => {
    if (!("webkitSpeechRecognition" in window)) return;
    const recognition = new window.webkitSpeechRecognition();
    recognition.lang = "en-US";
    recognition.continuous = true;
    recognition.onresult = (e) => setAnswer(prev => prev + " " + e.results[e.results.length - 1][0].transcript);
    recognition.onend = () => isRecognitionRunningRef.current = false;
    recognitionRef.current = recognition;
  }, []);

  const submitAnswer = async () => {
    if (isSubmittingRef.current || feedbackRef.current) return;
    stopMic();
    setIsSubmitting(true);
    isSubmittingRef.current = true;
    try {
      const result = await axios.post(ServerUrl + "/api/interview/submit-answer", {
        interviewId,
        questionIndex: currentIndexRef.current,
        answer: answerRef.current,
        timeTaken: timeLimitRef.current - timeLeft,
      }, { withCredentials: true });
      setFeedback(result.data.feedback);
      feedbackRef.current = result.data.feedback;
      setIsSubmitting(false);
      isSubmittingRef.current = false;
      await speakText(result.data.feedback);
    } catch (error) {
      console.error(error);
      setIsSubmitting(false);
      isSubmittingRef.current = false;
    }
  };

  useEffect(() => {
    if (timeLeft === 0 && !isSubmittingRef.current && !feedbackRef.current && !isIntroPhase) submitAnswer();
  }, [timeLeft]);

  const handleNext = async () => {
    setAnswer("");
    setFeedback("");
    feedbackRef.current = "";
    if (currentIndex + 1 >= questions.length) { finishInterview(); return; }
    const nextIndex = currentIndex + 1;
    setCurrentIndex(nextIndex);
    currentIndexRef.current = nextIndex;
    const nextTimeLimit = questions[nextIndex]?.timeLimit || 60;
    timeLimitRef.current = nextTimeLimit;
    setTimeLeft(nextTimeLimit);
    setTimeout(() => { if (isMicOnRef.current) startMic(); }, 500);
  };

  const finishInterview = async () => {
    stopMic(); setIsMicOn(false); isMicOnRef.current = false;
    try {
      const result = await axios.post(ServerUrl + "/api/interview/finish", { interviewId }, { withCredentials: true });
      onFinish(result.data);
    } catch (error) { console.error(error); }
  };

  useEffect(() => {
    return () => {
      if (recognitionRef.current) recognitionRef.current.abort();
      window.speechSynthesis.cancel();
    };
  }, []);

  return (
    <div className="min-h-[85vh] bg-surface rounded-[40px] shadow-2xl border border-border flex flex-col lg:flex-row overflow-hidden transition-colors duration-500">
      {/* Left: AI Visuals */}
      <div className="w-full lg:w-[40%] bg-primary/5 p-8 flex flex-col items-center border-r border-border relative">
        <div className="absolute top-4 left-6 flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-primary animate-pulse" />
          <span className="text-[10px] font-black uppercase tracking-widest text-primary">Live Session</span>
        </div>

        <div className="w-full aspect-square max-w-sm rounded-[32px] overflow-hidden shadow-2xl border-4 border-surface relative group">
          <video
            src={videoSource}
            ref={videoRef}
            muted
            playsInline
            className="w-full h-full object-cover transition-all duration-700 group-hover:grayscale-0"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary rounded-lg text-white">
                <FaRobot size={16} />
              </div>
              <div>
                <p className="text-white text-xs font-black uppercase tracking-widest">AI Interviewer</p>
                <p className="text-primary text-[10px] font-bold">Neural Engine Active</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 w-full space-y-6">
          <AnimatePresence mode="wait">
            {subtitle && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="bg-surface/80 backdrop-blur-md border border-primary/20 p-5 rounded-2xl shadow-sm text-center"
              >
                <p className="text-text-main text-sm font-semibold italic leading-relaxed">
                  "{subtitle}"
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="bg-surface border border-border rounded-3xl p-6 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <span className="text-[10px] font-black uppercase tracking-widest text-text-muted">Response Window</span>
              <div className="flex items-center gap-1.5">
                <div className={`w-2 h-2 rounded-full ${isAIPlaying ? 'bg-primary animate-ping' : 'bg-text-muted'}`} />
                <span className="text-[10px] font-bold text-text-main">{isAIPlaying ? 'Processing' : 'Standby'}</span>
              </div>
            </div>
            <div className="flex justify-center mb-6">
              <Timer timeLeft={timeLeft} totalTime={currentQuestion?.timeLimit} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-bg p-3 rounded-2xl text-center border border-border">
                <p className="text-xl font-black text-primary">{currentIndex + 1}</p>
                <p className="text-[9px] font-black uppercase text-text-muted">Progress</p>
              </div>
              <div className="bg-bg p-3 rounded-2xl text-center border border-border">
                <p className="text-xl font-black text-text-main">{questions.length}</p>
                <p className="text-[9px] font-black uppercase text-text-muted">Total</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right: Interaction Workspace */}
      <div className="flex-1 p-8 md:p-12 flex flex-col relative">
        {isIntroPhase ? (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex-1 flex flex-col items-center justify-center text-center space-y-10"
          >
            <div className="w-20 h-20 bg-primary/10 text-primary rounded-[28px] flex items-center justify-center">
              <FaUserCircle size={40} />
            </div>
            <div>
              <h2 className="text-3xl font-black text-text-main mb-3">Welcome, {userName}</h2>
              <p className="text-text-muted font-medium max-w-md mx-auto">Configuring your digital interviewer. Prepare yourself for the first question.</p>
            </div>
            <div className="bg-bg border border-border p-2 rounded-2xl flex gap-2">
              <button 
                onClick={() => setVoiceGender('female')}
                className={`px-8 py-3 rounded-xl font-black text-xs transition-all ${voiceGender === 'female' ? 'bg-primary text-white shadow-lg' : 'text-text-muted hover:text-text-main'}`}
              >
                FEMALE INTERFACE
              </button>
              <button 
                onClick={() => setVoiceGender('male')}
                className={`px-8 py-3 rounded-xl font-black text-xs transition-all ${voiceGender === 'male' ? 'bg-primary text-white shadow-lg' : 'text-text-muted hover:text-text-main'}`}
              >
                MALE INTERFACE
              </button>
            </div>
            <p className="text-[10px] font-black uppercase tracking-tighter text-text-muted">Interviewer personality selected at start</p>
          </motion.div>
        ) : (
          <>
            <div className="mb-10 flex justify-between items-start">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-black text-[10px]">
                  {currentIndex + 1}
                </div>
                <h2 className="text-xs font-black uppercase tracking-widest text-text-muted">Question Specification</h2>
              </div>
              
              <button 
                onClick={() => {
                  if(window.confirm("Are you sure you want to end this session early? We'll generate a report based on your answered questions.")) {
                    finishInterview();
                  }
                }}
                className="text-[10px] font-black uppercase tracking-widest text-red-500/60 hover:text-red-500 px-4 py-2 border border-red-500/20 hover:border-red-500/40 rounded-xl transition-all"
              >
                End Session
              </button>
            </div>
            <motion.div 
              key={currentIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-2xl font-black text-text-main leading-snug"
            >
              {currentQuestion?.question}
            </motion.div>

            <div className="flex-1 flex flex-col gap-6">
              <textarea
                onChange={(e) => setAnswer(e.target.value)}
                value={answer}
                placeholder="Transcribe your response or type manually..."
                className="flex-1 bg-bg p-8 rounded-[32px] border border-border focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all text-text-main font-semibold resize-none text-lg placeholder:text-text-muted/50 shadow-inner"
              />

              <AnimatePresence mode="wait">
                {!feedback ? (
                  <div className="flex items-center gap-4">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={toggleMic}
                      className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all ${
                        isMicOn ? 'bg-primary text-white shadow-lg shadow-primary/30' : 'bg-surface border border-border text-text-muted'
                      }`}
                    >
                      {isMicOn ? <FaMicrophone size={24} /> : <FaMicrophoneSlash size={24} />}
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={submitAnswer}
                      disabled={isSubmitting || !answer.trim()}
                      className="flex-1 bg-text-main text-surface py-5 rounded-2xl font-black text-lg transition-all disabled:opacity-30 flex items-center justify-center gap-3"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-surface/20 border-t-surface rounded-full animate-spin" />
                          ANALYZING DEPTH
                        </>
                      ) : "SUBMIT RESPONSE"}
                    </motion.button>
                  </div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-6"
                  >
                    <div className="bg-primary/5 border border-primary/20 p-8 rounded-[32px] relative">
                      <div className="absolute top-0 right-10 -translate-y-1/2 px-4 py-1 bg-primary text-white text-[10px] font-black uppercase rounded-full">AI Evaluation</div>
                      <p className="text-text-main font-bold italic leading-relaxed">{feedback}</p>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.02, x: 5 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleNext}
                      className="w-full bg-primary text-white py-5 rounded-2xl font-black text-lg shadow-lg shadow-primary/20 flex items-center justify-center gap-3"
                    >
                      {currentIndex + 1 >= questions.length ? "FINISH SIMULATION" : "CONTINUE TO NEXT"}
                      <BsArrowRight size={24} />
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Step2Interview;