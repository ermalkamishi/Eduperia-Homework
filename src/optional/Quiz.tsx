/*
  Which state do we need?
  - currentIndex: which question we are on (0, 1, 2, ...)
  - selected: the option the user clicked, or null if they haven't answered yet
  - score: how many answers were correct

  "Is the quiz finished?" does NOT need its own state. It can be calculated:
  when currentIndex has moved past the last question, the quiz is finished.
*/
import { useState } from "react";


const questions = [
  {
    question: "Which hook adds state to a component?",
    options: ["useEffect", "useState", "useRef", "useProps"],
    answer: "useState",
  },
  {
    question: "How do props flow in React?",
    options: ["Child to parent", "Parent to child", "Both ways", "They don't"],
    answer: "Parent to child",
  },
  {
    question: "Which attribute replaces class in JSX?",
    options: ["klass", "cssClass", "className", "styleClass"],
    answer: "className",
  },
  {
    question: "Which method creates a new array without changing the old one?",
    options: ["push", "splice", "map", "pop"],
    answer: "map",
  },
  {
    question: "What does a component need to show a list of items with .map()?",
    options: ["An id prop", "A key prop", "A name prop", "A list prop"],
    answer: "A key prop",
  },
];

function Quiz() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);

  const isFinished = currentIndex >= questions.length;

  const handleSelect = (option: string) => {
    setSelected(option);
    if (option === questions[currentIndex].answer) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    setCurrentIndex(currentIndex + 1);
    setSelected(null);
  };

  const handlePlayAgain = () => {
    setCurrentIndex(0);
    setSelected(null);
    setScore(0);
  };

  if (isFinished) {
    return (
      <div className="w-96 rounded-xl bg-gray-50 p-6 text-center shadow-md">
        <h1 className="mb-4 text-2xl font-bold text-gray-800">Quiz finished!</h1>
        <p className="mb-6 text-lg text-gray-700">
          You scored {score} out of {questions.length}
        </p>
        <button
          type="button"
          onClick={handlePlayAgain}
          className="rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700"
        >
          Play again
        </button>
      </div>
    );
  }

  const current = questions[currentIndex];
  const isCorrect = selected === current.answer;

  return (
    <div className="w-96 rounded-xl bg-gray-50 p-6 text-center shadow-md">
      <p className="mb-2 text-sm text-gray-500">
        Question {currentIndex + 1} of {questions.length}
      </p>
      <h1 className="mb-4 text-xl font-bold text-gray-800">{current.question}</h1>

      <div className="mb-4 flex flex-col gap-2">
        {current.options.map((option) => (
          <button
            key={option}
            type="button"
            disabled={selected !== null}
            onClick={() => handleSelect(option)}
            className={`rounded-lg border px-4 py-2 ${
              selected === option
                ? "border-indigo-600 bg-indigo-600 text-white"
                : "border-gray-300 bg-white text-gray-800 enabled:hover:bg-gray-100"
            } disabled:cursor-not-allowed`}
          >
            {option}
          </button>
        ))}
      </div>

      {selected !== null && (
        <>
          <p className={`mb-4 font-medium ${isCorrect ? "text-green-600" : "text-red-600"}`}>
            {isCorrect ? "Correct! ✅" : `Wrong, the answer was ${current.answer}`}
          </p>
          <button
            type="button"
            onClick={handleNext}
            className="rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700"
          >
            Next
          </button>
        </>
      )}
    </div>
  );
}

export default Quiz;
