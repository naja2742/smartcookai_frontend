import { useState, useRef, useEffect } from "react";
import {
  ChefHat,
  Clock,
  ArrowRight,
  ArrowLeft,
  Mic,
  MicOff,
} from "lucide-react";

export default function CookingMode({ recipe, setScreen }) {
  const steps = recipe?.steps || recipe?.preparationSteps || [
    { text: "Prepare all ingredients", time: 10 },
    { text: "Heat the pan with oil", time: 5 },
    { text: "Add chicken and cook", time: 10 },
    { text: "Add spices and stir well", time: 5 },
    { text: "Simmer for 5 minutes", time: 5 },
    { text: "Serve hot and enjoy", time: 0 },
  ];

  const [currentStep, setCurrentStep] = useState(0);
  const [seconds, setSeconds] = useState(steps[0]?.time * 60 || 60);
  const [isListening, setIsListening] = useState(false);

  const recognitionRef = useRef(null);

  useEffect(() => {
  const interval = setInterval(() => {
    setSeconds((prev) => (prev > 0 ? prev - 1 : 0));
  }, 1000);

  return () => clearInterval(interval);
}, []);
  // CLEANUP VOICE RECOGNITION
  useEffect(() => {
    return () => {
      recognitionRef.current?.stop();
    };
  }, []);

  // SPEAK FUNCTION
  const speak = (text) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1;
    speechSynthesis.speak(utterance);
  };

  // VOICE CONTROL
  const startVoice = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Voice not supported in this browser");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.continuous = true;

    recognition.onresult = (event) => {
      const command =
        event.results[event.results.length - 1][0].transcript.toLowerCase();

      if (command.includes("next")) {
        nextStep();
      } else if (command.includes("back") || command.includes("previous")) {
        prevStep();
      } else if (command.includes("repeat")) {
        speak(steps[currentStep]?.text || "");
      }
    };

    recognition.start();
    recognitionRef.current = recognition;
    setIsListening(true);
    speak("Voice assistant activated");
  };

  const stopVoice = () => {
    recognitionRef.current?.stop();
    setIsListening(false);
  };

  const nextStep = () => {
    setCurrentStep((prev) => {
      const next = Math.min(prev + 1, steps.length - 1);
      speak(steps[next]?.text || "");
      return next;
    });
  };

  const prevStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 0));
  };

  const formatTime = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  const total = steps[currentStep]?.time * 60 || 60;
  const progress = total ? (seconds / total) * 100 : 100;

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="max-w-3xl w-full bg-white rounded-3xl border border-gray-100 shadow-lg overflow-hidden">

        {/* HEADER */}
        <div className="bg-red-600 text-white p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ChefHat size={28} />
            <h1 className="text-xl font-bold">Cooking Mode</h1>
          </div>

          <div className="flex items-center gap-2 text-sm">
            <Clock size={16} />
            {recipe?.time || "25 mins"}
          </div>
        </div>

        <div className="p-8 space-y-6">

          {/* STEP */}
          <div className="bg-red-50 border border-red-100 rounded-2xl p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-2">
              Step {currentStep + 1} of {steps.length}
            </h2>

            <p className="text-gray-700 text-lg">
              {steps[currentStep]?.text || steps[currentStep] || "Step instruction"}
            </p>

            <p className="mt-2 text-sm text-gray-500">
              Time: {formatTime(seconds)}
            </p>
          </div>

          {/* VOICE */}
          <div className="flex items-center justify-between">
            <button
              onClick={isListening ? stopVoice : startVoice}
              className={`px-5 py-3 rounded-xl font-semibold flex items-center gap-2 transition-colors ${
                isListening
                  ? "bg-gray-200 text-gray-700 hover:bg-gray-300"
                  : "bg-red-600 text-white hover:bg-red-700"
              }`}
            >
              {isListening ? <MicOff size={18} /> : <Mic size={18} />}
              {isListening ? "Stop Voice" : "Start Voice"}
            </button>

            <button
              onClick={() => speak(steps[currentStep]?.text || steps[currentStep] || "")}
              className="px-5 py-3 bg-gray-100 rounded-xl font-semibold hover:bg-gray-200 transition-colors"
            >
              Repeat Step
            </button>
          </div>

          {/* TIMER BAR */}
          <div className="w-full h-2 bg-gray-100 rounded-full">
            <div
              className="h-2 bg-red-600 rounded-full transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* NAVIGATION */}
          <div className="flex justify-between pt-4">
            <button
              onClick={prevStep}
              className="px-6 py-3 bg-gray-100 rounded-xl flex items-center gap-2 hover:bg-gray-200 transition-colors"
            >
              <ArrowLeft size={18} />
              Back
            </button>

            <button
              onClick={nextStep}
              className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl flex items-center gap-2 transition-colors"
            >
              Next
              <ArrowRight size={18} />
            </button>
          </div>

          <button
            onClick={() => setScreen("landing")}
            className="w-full py-3 border border-gray-200 rounded-xl text-gray-600 hover:bg-gray-50 transition-colors"
          >
            Exit Cooking Mode
          </button>

        </div>
      </div>
    </div>
  );
}