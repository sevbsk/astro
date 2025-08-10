import React, { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Brain, CheckCircle, XCircle, Trophy, RefreshCw } from "lucide-react";
import { mockData } from "../mock/data";

const Quiz = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const handleAnswerSelect = (answerIndex) => {
    setSelectedAnswer(answerIndex);
  };

  const handleNextQuestion = () => {
    if (selectedAnswer === mockData.quizQuestions[currentQuestion].correct) {
      setScore(score + 1);
    }

    if (currentQuestion + 1 < mockData.quizQuestions.length) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setQuizCompleted(true);
    }
  };

  const showAnswer = () => {
    setShowResult(true);
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setScore(0);
    setShowResult(false);
    setQuizCompleted(false);
  };

  const getScoreMessage = () => {
    const percentage = (score / mockData.quizQuestions.length) * 100;
    if (percentage === 100) return "Превосходно! Вы настоящий астроном! 🌟";
    if (percentage >= 75) return "Отлично! Вы хорошо знаете космос! 🚀";
    if (percentage >= 50) return "Хорошо! Но есть куда расти! 🌙";
    return "Неплохо! Изучайте астрономию дальше! 🔭";
  };

  if (quizCompleted) {
    return (
      <section id="quiz" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/50">
        <div className="max-w-4xl mx-auto text-center">
          <Card className="p-8 bg-slate-800/50 border-purple-500/30 backdrop-blur-sm">
            <Trophy className="h-16 w-16 text-yellow-400 mx-auto mb-6" />
            <h2 className="text-4xl font-bold text-white mb-4">Викторина завершена!</h2>
            <p className="text-2xl text-purple-400 mb-4">
              Ваш результат: {score} из {mockData.quizQuestions.length}
            </p>
            <p className="text-xl text-gray-300 mb-8">{getScoreMessage()}</p>
            <Button 
              onClick={resetQuiz}
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold px-8 py-3 rounded-full"
            >
              <RefreshCw className="h-5 w-5 mr-2" />
              Пройти еще раз
            </Button>
          </Card>
        </div>
      </section>
    );
  }

  const question = mockData.quizQuestions[currentQuestion];

  return (
    <section id="quiz" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Астрономическая <span className="text-purple-400">викторина</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Проверьте свои знания о космосе! Такие же интересные вопросы ждут вас на мероприятии.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Progress bar */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-400">
                Вопрос {currentQuestion + 1} из {mockData.quizQuestions.length}
              </span>
              <span className="text-sm text-purple-400">
                Правильных ответов: {score}
              </span>
            </div>
            <div className="w-full bg-slate-700 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentQuestion + 1) / mockData.quizQuestions.length) * 100}%` }}
              ></div>
            </div>
          </div>

          <Card className="p-8 bg-slate-800/50 border-purple-500/30 backdrop-blur-sm">
            <div className="text-center mb-8">
              <Brain className="h-12 w-12 text-purple-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white mb-6">{question.question}</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {question.options.map((option, index) => (
                <Button
                  key={index}
                  variant={selectedAnswer === index ? "default" : "outline"}
                  className={`p-4 h-auto text-left justify-start transition-all duration-300 ${
                    selectedAnswer === index 
                      ? "bg-purple-600 hover:bg-purple-700 text-white border-purple-500" 
                      : "border-purple-500/30 text-gray-300 hover:bg-purple-500/10 hover:border-purple-500"
                  } ${
                    showResult && index === question.correct 
                      ? "bg-green-600 hover:bg-green-700 border-green-500"
                      : ""
                  } ${
                    showResult && selectedAnswer === index && index !== question.correct
                      ? "bg-red-600 hover:bg-red-700 border-red-500"
                      : ""
                  }`}
                  onClick={() => !showResult && handleAnswerSelect(index)}
                  disabled={showResult}
                >
                  <div className="flex items-center space-x-3">
                    <span className="w-8 h-8 rounded-full border-2 border-current flex items-center justify-center text-sm font-bold">
                      {String.fromCharCode(65 + index)}
                    </span>
                    <span>{option}</span>
                    {showResult && index === question.correct && (
                      <CheckCircle className="h-5 w-5 text-green-400 ml-auto" />
                    )}
                    {showResult && selectedAnswer === index && index !== question.correct && (
                      <XCircle className="h-5 w-5 text-red-400 ml-auto" />
                    )}
                  </div>
                </Button>
              ))}
            </div>

            <div className="text-center">
              {!showResult && selectedAnswer !== null && (
                <Button 
                  onClick={showAnswer}
                  className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold px-8 py-3 rounded-full mr-4"
                >
                  Проверить ответ
                </Button>
              )}
              
              {showResult && (
                <Button 
                  onClick={handleNextQuestion}
                  className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white font-semibold px-8 py-3 rounded-full"
                >
                  {currentQuestion + 1 < mockData.quizQuestions.length ? "Следующий вопрос" : "Завершить викторину"}
                </Button>
              )}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Quiz;