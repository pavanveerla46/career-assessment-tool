import { useState } from "react";
import { useLocation, useNavigate } from "react-router";

interface Question {
  id: number;
  text: string;
}

const questions: Question[] = [
  { id: 1, text: "Do you enjoy coding and technology?" },
  { id: 2, text: "Do you enjoy drawing or designing?" },
  { id: 3, text: "Do you like leading people?" },
  { id: 4, text: "Do you enjoy building apps?" },
  { id: 5, text: "Do you like solving logical puzzles?" },
  { id: 6, text: "Do you enjoy photography or video editing?" },
  { id: 7, text: "Do you like designing graphics?" },
  { id: 8, text: "Do you enjoy organizing events?" },
  { id: 9, text: "Do you like decision-making?" },
  { id: 10, text: "Do you enjoy planning projects?" },
  { id: 11, text: "Do you like analyzing data?" },
  { id: 12, text: "Are you interested in health & wellness?" },
];

export function AssessmentPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const studentName = location.state?.studentName || "Student";
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [showResult, setShowResult] = useState(false);

  const progress = (Object.keys(answers).length / questions.length) * 100;

  const handleAnswerChange = (questionId: number, value: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  const handleRevealFuture = () => {
    if (Object.keys(answers).length === questions.length) {
      setShowResult(true);
    } else {
      alert("Please answer all questions before revealing your future!");
    }
  };

  const getCareerRecommendation = () => {
    const yesAnswers = Object.values(answers).filter((a) => a === "yes").length;
    
    if (yesAnswers >= 9) {
      return "🚀 Software Developer - You have a strong passion for technology and problem-solving!";
    } else if (yesAnswers >= 6) {
      return "🎨 Creative Designer - Your creative and technical skills make you perfect for design!";
    } else if (yesAnswers >= 3) {
      return "📊 Project Manager - You have great leadership and organizational skills!";
    } else {
      return "🌟 Explorer - Keep exploring different fields to find your true passion!";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 via-purple-600 to-blue-600 py-8 px-4">
      {/* Back Button */}
      <button
        onClick={() => navigate("/student-login")}
        className="absolute top-6 left-6 px-4 py-2 bg-white/90 hover:bg-white rounded-lg shadow-md transition-colors flex items-center gap-2 text-gray-700"
      >
        <span>←</span>
        <span>Back</span>
      </button>

      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-3xl shadow-2xl p-6 md:p-10">
          {/* Header with Moon Icon */}
          <div className="relative mb-6">
            <h1 className="text-3xl md:text-4xl text-center">
              🤖 AI Career Assessment
            </h1>
            <div className="absolute top-0 right-0 text-2xl">🌙</div>
          </div>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-purple-500 to-blue-600 transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="text-sm text-gray-600 mt-2 text-center">
              {Object.keys(answers).length} of {questions.length} questions answered
            </p>
          </div>

          {/* Questions */}
          <div className="space-y-6 mb-8">
            {questions.map((question) => (
              <div
                key={question.id}
                className="p-4 border border-gray-200 rounded-lg hover:border-purple-300 transition-colors"
              >
                <p className="mb-3 text-gray-800">{question.text}</p>
                <div className="flex gap-6">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name={`question-${question.id}`}
                      value="yes"
                      checked={answers[question.id] === "yes"}
                      onChange={(e) =>
                        handleAnswerChange(question.id, e.target.value)
                      }
                      className="w-4 h-4 text-blue-600 cursor-pointer"
                    />
                    <span className="text-gray-700">Yes</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name={`question-${question.id}`}
                      value="no"
                      checked={answers[question.id] === "no"}
                      onChange={(e) =>
                        handleAnswerChange(question.id, e.target.value)
                      }
                      className="w-4 h-4 text-blue-600 cursor-pointer"
                    />
                    <span className="text-gray-700">No</span>
                  </label>
                </div>
              </div>
            ))}
          </div>

          {/* Reveal Button */}
          <div className="text-center mb-6">
            <button
              onClick={handleRevealFuture}
              className="px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all shadow-lg text-lg"
            >
              Reveal My Future
            </button>
          </div>

          {/* Result Area */}
          {showResult && (
            <div className="mb-6 p-6 bg-gradient-to-r from-purple-50 to-blue-50 border-2 border-purple-300 rounded-lg">
              <h2 className="text-2xl mb-3 text-center text-purple-900">
                Your Career Path
              </h2>
              <p className="text-xl text-center text-gray-800">
                {getCareerRecommendation()}
              </p>
            </div>
          )}

          {/* Footer Buttons */}
          <div className="flex flex-wrap justify-center gap-4">
            <button className="px-6 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors shadow-sm flex items-center gap-2">
              <span>🔊</span>
              <span>Listen</span>
            </button>
            <button className="px-6 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors shadow-sm flex items-center gap-2">
              <span>📄</span>
              <span>Save PDF</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}