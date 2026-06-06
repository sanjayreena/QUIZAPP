import React from "react";
import questions from "./questions";
import { useState } from "react";

const App = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectAnswered] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  //handle answer click
  const handleAnswerClick = (index) => {
    if (isAnswered || isFinished) return;

    setSelectAnswered(index);
    setIsAnswered(true);

    if (index === questions[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }
  };

  // handle next click
  const handleNextClick = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectAnswered(null);
      setIsAnswered(false);
    } else {
      setIsFinished(true);
    }
  };

  //handel reset button
  const handleResetButton = () => {
    setCurrentQuestion(0);
    setSelectAnswered(null);
    setIsAnswered(false);
    setScore(0);
    setIsFinished(false);
  };

  return (
    <>
      <div className="card-container">
        <div className="header">
          <h1>QZ App</h1>
          {!isFinished ? (
            <p>
              {currentQuestion + 1}:{questions[currentQuestion].question}
            </p>
          ) : (
            <p>
              quiz is finished! your score {score}/{questions.length}
            </p>
          )}
        </div>

        {!isFinished && (
          <ul className="question">
            {questions[currentQuestion].options.map((option, index) => {
              let className = "";

              if (isAnswered) {
                if (index === questions[currentQuestion].correctAnswer) {
                  className = "correct";
                } else if (index === selectedAnswer) {
                  className = "incorrect";
                }
              }

              return (
                <li
                  key={index}
                  className={className}
                  onClick={() => handleAnswerClick(index)}
                >
                  {option}
                </li>
              );
            })}
          </ul>
        )}

        {!isFinished ? (
          currentQuestion === questions.length-1 ? (
            <button onClick= {handleNextClick}>Finish Quiz</button>
          ):
        (
          <button onClick= {handleNextClick}>Next Question</button>
        )) : (
          <button onClick={handleResetButton}>reset quiz</button>
        )}

      </div>
    </>
  );
};

export default App;
