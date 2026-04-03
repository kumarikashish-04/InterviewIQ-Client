import React, { useState, useRef, useEffect } from "react";
import femaleVideo from "../assets/Videos/female-ai.mp4";
import maleVideo from "../assets/Videos/male-ai.mp4";
import { Timer } from "./Timer";
import axios from "axios";
import { ServerUrl } from "../App";
import { motion } from "motion/react";
import { FaMicrophone, FaMicrophoneSlash } from "react-icons/fa";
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

  // --------------------------mic setup------------------------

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

    if (newVal) {
      startMic();
    } else {
      stopMic();
    }
  };

  // Initial voice load — picks female by default
  useEffect(() => {
    const loadVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      if (!voices.length) return;

      const femaleNames = [
        "Microsoft Zira - English (United States)",
        "Google UK English Female",
        "Microsoft Heera - English (India)",
        "Samantha",
      ];

      const maleNames = [
        "Microsoft David - English (United States)",
        "Google UK English Male",
        "Microsoft Ravi - English (India)",
        "Microsoft Mark - English (United States)",
      ];

      const femaleVoice = femaleNames
        .map((name) => voices.find((v) => v.name === name))
        .find(Boolean);

      if (femaleVoice) {
        setSelectedVoice(femaleVoice);
        setVoiceGender("female");
        return;
      }

      const maleVoice = maleNames
        .map((name) => voices.find((v) => v.name === name))
        .find(Boolean);

      if (maleVoice) {
        setSelectedVoice(maleVoice);
        setVoiceGender("male");
        return;
      }

      setSelectedVoice(voices[0]);
      setVoiceGender("female");
    };
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }, []);

  // ✅ NEW: Re-select voice when user toggles gender during intro phase
  useEffect(() => {
    if (!isIntroPhase) return;

    const voices = window.speechSynthesis.getVoices();
    if (!voices.length) return;

    const femaleNames = [
      "Microsoft Zira - English (United States)",
      "Google UK English Female",
      "Microsoft Heera - English (India)",
      "Samantha",
    ];

    const maleNames = [
      "Microsoft David - English (United States)",
      "Google UK English Male",
      "Microsoft Ravi - English (India)",
      "Microsoft Mark - English (United States)",
    ];

    const preferredNames = voiceGender === "male" ? maleNames : femaleNames;
    const fallbackNames = voiceGender === "male" ? femaleNames : maleNames;

    const preferred = preferredNames
      .map((name) => voices.find((v) => v.name === name))
      .find(Boolean);

    if (preferred) {
      setSelectedVoice(preferred);
      return;
    }

    const fallback = fallbackNames
      .map((name) => voices.find((v) => v.name === name))
      .find(Boolean);

    if (fallback) {
      setSelectedVoice(fallback);
      return;
    }

    setSelectedVoice(voices[0]);
  }, [voiceGender]);

  const videoSource = voiceGender === "male" ? maleVideo : femaleVideo;

  // ----------------------speak function-------------------------

  const speakText = (text) => {
    return new Promise((resolve) => {
      if (!window.speechSynthesis || !selectedVoice) {
        resolve();
        return;
      }
      window.speechSynthesis.cancel();

      const humanText = text.replace(/,/g, ", ...").replace(/\./g, ". ...");

      const utterance = new SpeechSynthesisUtterance(humanText);
      utterance.voice = selectedVoice;
      utterance.rate = 0.92;
      utterance.pitch = 1.05;
      utterance.volume = 1;

      utterance.onstart = () => {
        setIsAIPlaying(true);
        stopMic();
        videoRef.current?.play();
      };

      utterance.onend = () => {
        if (videoRef.current) {
          videoRef.current.pause();
          videoRef.current.currentTime = 0;
        }
        setIsAIPlaying(false);

        if (isMicOnRef.current) {
          startMic();
        }
        setTimeout(() => {
          setSubtitle("");
          resolve();
        }, 300);
      };

      setSubtitle(text);
      window.speechSynthesis.speak(utterance);
    });
  };

  // Intro phase — runs once when voice is ready
  useEffect(() => {
    if (!selectedVoice || !isIntroPhase) return;

    const runIntro = async () => {
      await speakText(
        `Hi ${userName}, it's great to meet you today. I hope you're feeling confident and ready`
      );
      await speakText(
        "I'll ask you a few questions. Just answer naturally and take your time. Let's begin."
      );
      setIsIntroPhase(false);
    };

    runIntro();
  }, [selectedVoice]);

  useEffect(() => {
    if (!selectedVoice || isIntroPhase || !currentQuestion) return;

    const askQuestion = async () => {
      await new Promise((r) => setTimeout(r, 800));

      if (currentIndex === questions.length - 2) {
        await speakText("Alright, next question might be a bit more challenging.");
      }

      await speakText(currentQuestion.question);
    };

    askQuestion();
  }, [currentIndex, isIntroPhase, selectedVoice]);

  // Timer countdown
  useEffect(() => {
    if (isIntroPhase) return;
    if (!currentQuestion) return;
    if (isSubmitting) return;
    if (isAIPlaying) return;
    if (feedback) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isIntroPhase, currentIndex, isSubmitting, isAIPlaying, feedback]);

  // Voice to text
  useEffect(() => {
    if (!("webkitSpeechRecognition" in window)) return;
    const recognition = new window.webkitSpeechRecognition();
    recognition.lang = "en-US";
    recognition.continuous = true;
    recognition.interimResults = false;
    recognition.onresult = (event) => {
      const transcript = event.results[event.results.length - 1][0].transcript;
      setAnswer((prev) => prev + " " + transcript);
    };
    recognition.onend = () => {
      isRecognitionRunningRef.current = false;
    };
    recognition.onerror = () => {
      isRecognitionRunningRef.current = false;
    };
    recognitionRef.current = recognition;
  }, []);

  const submitAnswer = async () => {
    if (isSubmittingRef.current || feedbackRef.current) return;

    stopMic();
    setIsSubmitting(true);
    isSubmittingRef.current = true;

    try {
      const result = await axios.post(
        ServerUrl + "/api/interview/submit-answer",
        {
          interviewId,
          questionIndex: currentIndexRef.current,
          answer: answerRef.current,
          timeTaken: timeLimitRef.current - timeLeft,
        },
        { withCredentials: true }
      );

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
    if (isIntroPhase || !currentQuestion) return;

    if (timeLeft === 0 && !isSubmittingRef.current && !feedbackRef.current) {
      submitAnswer();
    }
  }, [timeLeft]);

  const handleNext = async () => {
    setAnswer("");
    setFeedback("");
    feedbackRef.current = "";

    if (currentIndex + 1 >= questions.length) {
      finishInterview();
      return;
    }

    await speakText("Alright, let's now move to the next question.");

    const nextIndex = currentIndex + 1;
    setCurrentIndex(nextIndex);
    currentIndexRef.current = nextIndex;

    const nextTimeLimit = questions[nextIndex]?.timeLimit || 60;
    timeLimitRef.current = nextTimeLimit;
    setTimeLeft(nextTimeLimit);

    setTimeout(() => {
      if (isMicOnRef.current) startMic();
    }, 500);
  };

  const finishInterview = async () => {
    stopMic();
    setIsMicOn(false);
    isMicOnRef.current = false;

    try {
      const result = await axios.post(
        ServerUrl + "/api/interview/finish",
        { interviewId },
        { withCredentials: true }
      );
      console.log(result.data);
      onFinish(result.data);
    } catch (error) {
      console.error(error);
    }
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
        recognitionRef.current.abort();
      }
      window.speechSynthesis.cancel();
    };
  }, []);

  return (
    <div
      className="min-h-screen bg-linear-to-br from-emerald-50
      via-white to-teal-100 flex items-center justify-center p-4 sm:p-6"
    >
      <div
        className="w-full max-w-350 min-h-[80vh]
        bg-white rounded-3xl shadow-2xl border border-gray-200 flex flex-col lg:flex-row
        overflow-hidden"
      >
        {/* Video section */}
        <div
          className="w-full lg:w-[35%] bg-white flex
          flex-col items-center p-6 space-y-6 border-r border-gray-300"
        >
          <div className="w-full max-w-md rounded-2xl overflow-hidden shadow-xl">
            <video
              src={videoSource}
              key={videoSource}
              ref={videoRef}
              muted
              playsInline
              preload="auto"
              className="w-full h-auto object-cover"
            />
          </div>

          {/* Subtitle */}
          {subtitle && (
            <div className="w-full max-w-md bg-gray-50 border border-gray-200 p-4 shadow-md rounded-xl">
              <p className="text-gray-700 text-sm sm:text-base font-medium text-center leading-relaxed">
                {subtitle}
              </p>
            </div>
          )}

          {/* Timer */}
          <div className="w-full max-w-md bg-white border border-gray-200 rounded-2xl shadow-md p-6 space-y-5">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-500">Interview Status</span>
              {isAIPlaying && (
                <span className="text-sm font-semibold text-emerald-600">
                  AI Speaking
                </span>
              )}
            </div>
            <div className="h-px bg-gray-200" />
            <div className="flex justify-center">
              <Timer timeLeft={timeLeft} totalTime={currentQuestion?.timeLimit} />
            </div>
            <div className="h-px bg-gray-200" />
            <div className="grid grid-cols-2 gap-6 text-center">
              <div>
                <span className="text-2xl font-bold text-emerald-600">
                  {currentIndex + 1}
                </span>
                <p className="text-xs text-gray-500">Current Question</p>
              </div>
              <div>
                <span className="text-2xl font-bold text-emerald-600">
                  {questions.length}
                </span>
                <p className="text-xs text-gray-500">Total Questions</p>
              </div>
            </div>
          </div>
        </div>

        {/* Text section */}
        <div className="flex-1 flex flex-col p-4 sm:p-6 md:p-8 relative">
          <h2 className="text-xl sm:text-2xl font-bold text-green-800 mb-6">
            AI Smart Interview
          </h2>

          {/* ✅ NEW: Gender toggle — visible only during intro, locked after */}
          {isIntroPhase ? (
            <div className="flex items-center justify-center gap-4 mb-6 p-4 bg-gray-50 rounded-2xl border border-gray-200">
              <span className="text-sm text-gray-500 font-medium">AI Interviewer:</span>
              <div className="flex items-center gap-2 bg-white rounded-full border border-gray-200 shadow-sm p-1">
                <button
                  onClick={() => setVoiceGender("female")}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                    voiceGender === "female"
                      ? "bg-emerald-500 text-white shadow"
                      : "text-gray-400 hover:text-gray-600"
                  }disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  👩 Female
                </button>
                <button
                  onClick={() => setVoiceGender("male")}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                    voiceGender === "male"
                      ? "bg-emerald-500 text-white shadow"
                      : "text-gray-400 hover:text-gray-600"
                  } disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  👨 Male
                </button>
              </div>
              <span className="text-xs text-gray-400">(Select Interviewer Gender)</span>
            </div>
          ) : (
            <div className="flex items-center gap-2 mb-4 text-xs text-gray-400">
              <span>🔒 AI Interviewer: {voiceGender === "female" ? "👩 Female" : "👨 Male"}</span>
            </div>
          )}

          {!isIntroPhase && (
            <div className="relative bg-gray-50 mb-6 p-4 sm:p-6 rounded-2xl border border-gray-200 shadow-sm">
              <p className="text-xs sm:text-sm text-gray-400 mb-2">
                Question {currentIndex + 1} of {questions.length}
              </p>
              <div className="text-base sm:text-lg font-semibold text-gray-800 leading-relaxed">
                {currentQuestion?.question}
              </div>
            </div>
          )}

          <textarea
            onChange={(e) => setAnswer(e.target.value)}
            value={answer}
            placeholder="Type your answer here...."
            className="flex-1 bg-gray-100 p-4 sm:p-6 rounded-2xl resize-none outline-none
              border border-gray-200 focus:ring-2 focus:ring-emerald-500 transition text-gray-800"
          />

          {!feedback ? (
            <div className="flex items-center gap-4 mt-6">
              <motion.button
                onClick={toggleMic}
                whileTap={{ scale: 0.9 }}
                className="w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center rounded-full
                  bg-black text-white shadow-lg"
              >
                {isMicOn ? <FaMicrophone size={20} /> : <FaMicrophoneSlash size={20} />}
              </motion.button>

              <motion.button
                onClick={submitAnswer}
                disabled={isSubmitting || !!feedback}
                whileTap={{ scale: 0.9 }}
                className="flex-1 bg-gradient-to-r from-emerald-600 to-teal-500 text-white
                  py-3 sm:py-4 rounded-2xl shadow-lg hover:opacity-90 transition font-semibold
                  disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Submitting...." : "Submit Answer"}
              </motion.button>
            </div>
          ) : (
            <motion.div
              className="mt-6 bg-emerald-50 p-5 rounded-2xl shadow-sm"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <p className="text-emerald-900 font-medium mb-4">{feedback}</p>
              <button
                onClick={handleNext}
                className="w-full bg-gradient-to-r from-emerald-500 to-teal-500
                text-white py-3 rounded-xl shadow-md hover:opacity-90 transition
                flex items-center justify-center gap-2"
              >
                {currentIndex + 1 >= questions.length ? "Finish Interview" : "Next Question"}
                <BsArrowRight size={18} />
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Step2Interview;