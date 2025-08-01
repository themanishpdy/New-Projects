import React, { useState, useEffect } from 'react';

const questions = [
  {
    question: 'What is the capital of France?',
    options: ['Berlin', 'Paris', 'Madrid', 'Rome'],
    answer: 'Paris',
  },
  {
    question: 'Who developed React?',
    options: ['Google', 'Facebook', 'Twitter', 'Amazon'],
    answer: 'Facebook',
  },
  {
    question: 'What year was JavaScript created?',
    options: ['1990', '1995', '2000', '2005'],
    answer: '1995',
  },
  {
    question: 'What does HTML stand for?',
    options: [
      'HyperText Markup Language',
      'Home Tool Markup Language',
      'Hyperlink and Text Markup Language',
      'Hyper Tool Multi Language',
    ],
    answer: 'HyperText Markup Language',
  },
  {
    question: 'What is the boiling point of water?',
    options: ['90°C', '100°C', '110°C', '120°C'],
    answer: '100°C',
  },
  {
    question: 'Which company developed the Windows OS?',
    options: ['Apple', 'Microsoft', 'IBM', 'Intel'],
    answer: 'Microsoft',
  },
  {
    question: 'Which planet is known as the Red Planet?',
    options: ['Earth', 'Venus', 'Mars', 'Jupiter'],
    answer: 'Mars',
  },
  {
    question: 'Who is the founder of Tesla?',
    options: ['Elon Musk', 'Steve Jobs', 'Bill Gates', 'Jeff Bezos'],
    answer: 'Elon Musk',
  },
  {
    question: 'What is the chemical symbol for Gold?',
    options: ['Au', 'Ag', 'Go', 'Gd'],
    answer: 'Au',
  },
  {
    question: 'In which year did World War II end?',
    options: ['1940', '1945', '1950', '1939'],
    answer: '1945',
  },
  {
    question: 'Which language is used to style web pages?',
    options: ['HTML', 'Python', 'JavaScript', 'CSS'],
    answer: 'CSS',
  },
  {
    question: 'Which organ purifies our blood?',
    options: ['Lungs', 'Heart', 'Liver', 'Kidney'],
    answer: 'Kidney',
  },
  {
    question: 'Who painted the Mona Lisa?',
    options: ['Leonardo da Vinci', 'Pablo Picasso', 'Vincent van Gogh', 'Michelangelo'],
    answer: 'Leonardo da Vinci',
  },
  {
    question: 'Which is the largest mammal?',
    options: ['Elephant', 'Blue Whale', 'Giraffe', 'Hippopotamus'],
    answer: 'Blue Whale',
  },
  {
    question: 'What is React primarily used for?',
    options: ['Game development', 'Mobile apps', 'UI building', 'Database design'],
    answer: 'UI building',
  },
  {
    question: 'Which data structure uses LIFO?',
    options: ['Queue', 'Stack', 'Array', 'Linked List'],
    answer: 'Stack',
  },
  {
    question: 'What is the value of PI (π) approximately?',
    options: ['2.14', '3.14', '3.41', '2.71'],
    answer: '3.14',
  },
  {
    question: 'Which HTML tag is used for inserting an image?',
    options: ['<img>', '<src>', '<image>', '<picture>'],
    answer: '<img>',
  },
  {
    question: 'Which programming language is used for Android app development?',
    options: ['Swift', 'Kotlin', 'Ruby', 'PHP'],
    answer: 'Kotlin',
  },
  {
    question: 'Which planet has the most moons?',
    options: ['Earth', 'Mars', 'Jupiter', 'Saturn'],
    answer: 'Saturn',
  },
  {
    question: 'What does CPU stand for?',
    options: ['Central Processing Unit', 'Computer Power Unit', 'Control Program Unit', 'Central Power Unit'],
    answer: 'Central Processing Unit',
  },
  {
    question: 'Which device is used to measure temperature?',
    options: ['Thermometer', 'Barometer', 'Altimeter', 'Hygrometer'],
    answer: 'Thermometer',
  },
  {
    question: 'What is the national language of India?',
    options: ['English', 'Hindi', 'Tamil', 'Bengali'],
    answer: 'Hindi',
  }
];


export default function QuizApp() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState('');
  const [showScore, setShowScore] = useState(false);
  const [timer, setTimer] = useState(10);
  const [leaderboard, setLeaderboard] = useState(() => {
    return JSON.parse(localStorage.getItem('leaderboard')) || [];
  });

  useEffect(() => {
    if (timer === 0) handleNext();
    const interval = setInterval(() => setTimer(t => t - 1), 1000);
    return () => clearInterval(interval);
  }, [timer]);

  const handleAnswer = (option) => {
    setSelected(option);
    if (option === questions[currentQuestion].answer) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelected('');
      setTimer(10);
    } else {
      setShowScore(true);
      const name = prompt('Enter your name for the leaderboard:') || 'Anonymous';
      const newLeaderboard = [...leaderboard, { name, score }];
      localStorage.setItem('leaderboard', JSON.stringify(newLeaderboard));
      setLeaderboard(newLeaderboard);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setSelected('');
    setShowScore(false);
    setTimer(10);
  };

  return (
    <div className="quiz-container">
      <h1 className="quiz-title">Quiz App</h1>
      {showScore ? (
        <div>
          <h2 className="question-text">Final Score: {score}</h2>
          <button className="restart-btn" onClick={restartQuiz}>Restart</button>
          <div className="leaderboard">
            <h3 className="leaderboard-title">Leaderboard</h3>
            <ul>
              {leaderboard.sort((a, b) => b.score - a.score).map((entry, idx) => (
                <li key={idx}>{entry.name}: {entry.score}</li>
              ))}
            </ul>
          </div>
        </div>
      ) : (
        <div>
          <h2 className="question-text">{questions[currentQuestion].question}</h2>
          <p className="timer">Time left: {timer}s</p>
          <div className="options-container">
            {questions[currentQuestion].options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(option)}
                className={`option-btn ${selected === option ? 'option-selected' : ''}`}
              >
                {option}
              </button>
            ))}
          </div>
          <button
            className="next-btn"
            onClick={handleNext}
            disabled={!selected && timer > 0}
          >
            Next
          </button>
        </div>
      )}

      {/* Inline CSS inside JSX */}
      <style>{`
        .quiz-container {
          padding: 1rem;
          max-width: 600px;
          margin: auto;
          text-align: center;
          font-family: sans-serif;
        }

        .quiz-title {
          font-size: 24px;
          font-weight: bold;
          margin-bottom: 1rem;
        }

        .question-text {
          font-size: 18px;
          margin-bottom: 0.5rem;
        }

        .timer {
          font-size: 14px;
          color: gray;
          margin-bottom: 1rem;
        }

        .options-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
        }

        .option-btn {
          padding: 0.5rem 1rem;
          border: 1px solid #ccc;
          width: 50%;
          border-radius: 4px;
          background-color: white;
          cursor: pointer;
          transition: background-color 0.2s ease;
        }

        .option-btn:hover {
          background-color: #f0f0f0;
        }

        .option-selected {
          background-color: #86efac !important; /* green-300 */
        }

        .next-btn,
        .restart-btn {
          margin-top: 1rem;
          padding: 0.5rem 1.25rem;
          background-color: #2563eb; /* blue-600 */
          color: white;
          border: none;
          border-radius: 4px;
          cursor: pointer;
        }

        .next-btn:disabled {
          background-color: #94a3b8;
          cursor: not-allowed;
        }

        .leaderboard {
          margin-top: 1.5rem;
        }

        .leaderboard-title {
          font-weight: 600;
          font-size: 18px;
          margin-bottom: 0.5rem;
        }

        .leaderboard ul {
          padding: 0;
          list-style: none;
        }

        .leaderboard li {
          margin: 4px 0;
        }
      `}</style>
    </div>
  );
}
