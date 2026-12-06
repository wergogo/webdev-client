import type { ReactNode } from "react";
import { FaCheck, FaTimes } from "react-icons/fa";
import HtmlContent from "./HtmlContent";
import type { GradedAnswer, Question } from "../../../store/quizzesStore";

const optionsFor = (question: Question) =>
  question.type === "TRUE_FALSE"
    ? [
        { value: "true", text: "True", correct: question.correctAnswer },
        { value: "false", text: "False", correct: !question.correctAnswer },
      ]
    : question.choices.map((choice) => ({
        value: choice._id,
        text: choice.text,
        correct: choice.correct,
      }));

export default function QuestionCard({
  heading,
  question,
  answer = "",
  onAnswer,
  graded,
  showCorrectAnswer = false,
  actions,
}: {
  heading: string;
  question: Question;
  answer?: string;
  onAnswer?: (answer: string) => void;
  graded?: GradedAnswer;
  showCorrectAnswer?: boolean;
  actions?: ReactNode;
}) {
  const borderColor = graded
    ? graded.correct
      ? "border-green-600"
      : "border-red-600"
    : "border-neutral-300";
  return (
    <div className={`wd-question-card mb-4 rounded border-2 bg-white ${borderColor}`}>
      <div className="flex items-center justify-between gap-2 border-b border-neutral-300 bg-neutral-100 px-4 py-2">
        <h3 className="m-0 flex items-center gap-2 text-lg font-semibold">
          {graded &&
            (graded.correct ? (
              <FaCheck className="wd-correct text-green-600" title="Correct" />
            ) : (
              <FaTimes className="wd-incorrect text-red-600" title="Incorrect" />
            ))}
          {heading}
        </h3>
        <div className="flex items-center gap-3 whitespace-nowrap">
          <span className="font-semibold">
            {graded ? `${graded.points} / ${question.points}` : question.points} pts
          </span>
          {actions}
        </div>
      </div>
      <div className="p-4">
        <HtmlContent html={question.question} className="mb-3" />
        {question.type === "FILL_IN_BLANK" ? (
          <div>
            <input
              value={answer}
              disabled={!onAnswer}
              onChange={(e) => onAnswer?.(e.target.value)}
              placeholder="Your answer"
              className={`wd-blank-answer rounded border px-3 py-1.5 ${
                graded && !graded.correct
                  ? "border-red-600 text-red-700"
                  : "border-neutral-300"
              }`}
            />
            {showCorrectAnswer && (
              <p className="mt-2 mb-0 text-green-700">
                Correct answers:{" "}
                {question.possibleAnswers.filter((possible) => possible).join(", ")}
              </p>
            )}
          </div>
        ) : (
          <ul className="m-0 list-none p-0">
            {optionsFor(question).map((option) => {
              const selected = answer === option.value;
              const color =
                showCorrectAnswer && option.correct
                  ? "font-semibold text-green-700"
                  : graded && selected && !graded.correct
                    ? "text-red-700"
                    : "";
              return (
                <li key={option.value} className="border-t border-neutral-200 py-2">
                  <label className={`flex items-start gap-2 ${color}`}>
                    <input
                      type="radio"
                      name={`answer-${question._id}`}
                      checked={selected}
                      disabled={!onAnswer}
                      onChange={() => onAnswer?.(option.value)}
                      className="mt-1"
                    />
                    <span className="whitespace-pre-wrap">{option.text}</span>
                    {showCorrectAnswer && option.correct && (
                      <span className="text-sm">(correct answer)</span>
                    )}
                  </label>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
