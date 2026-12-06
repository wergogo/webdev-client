import Link from "next/link";
import { FaBan, FaCheckCircle, FaPencilAlt } from "react-icons/fa";
import {
  ASSIGNMENT_GROUPS,
  QUIZ_TYPES,
  SHOW_CORRECT_ANSWERS,
  allowedAttempts,
  formatDate,
  quizPoints,
  yesNo,
} from "../utils";
import type { Quiz } from "../../../../store/quizzesStore";

const buttonClass =
  "inline-flex items-center gap-2 rounded border border-neutral-300 bg-neutral-100 px-3 py-1.5 text-neutral-900 no-underline";

export default function FacultyQuizDetails({ quiz }: { quiz: Quiz }) {
  const quizPath = `/courses/${quiz.course}/quizzes/${quiz._id}`;
  const properties: [string, string | number][] = [
    ["Quiz Type", QUIZ_TYPES[quiz.quizType]],
    ["Points", quizPoints(quiz)],
    ["Assignment Group", ASSIGNMENT_GROUPS[quiz.assignmentGroup]],
    ["Shuffle Answers", yesNo(quiz.shuffleAnswers)],
    ["Time Limit", quiz.timeLimit ? `${quiz.timeLimit} Minutes` : "No time limit"],
    ["Multiple Attempts", yesNo(quiz.multipleAttempts)],
    ["How Many Attempts", allowedAttempts(quiz)],
    ["Show Correct Answers", SHOW_CORRECT_ANSWERS[quiz.showCorrectAnswers]],
    ["Access Code", quiz.accessCode || "None"],
    ["One Question at a Time", yesNo(quiz.oneQuestionAtATime)],
    ["Webcam Required", yesNo(quiz.webcamRequired)],
    ["Lock Questions After Answering", yesNo(quiz.lockQuestionsAfterAnswering)],
  ];
  return (
    <div id="wd-quiz-details" className="max-w-4xl">
      <div className="mb-3 flex items-center justify-end gap-2">
        <span className={quiz.published ? "me-auto text-green-700" : "me-auto text-neutral-500"}>
          {quiz.published ? (
            <FaCheckCircle className="me-1 inline" />
          ) : (
            <FaBan className="me-1 inline" />
          )}
          {quiz.published ? "Published" : "Not Published"}
        </span>
        <Link id="wd-quiz-preview" href={`${quizPath}/preview`} className={buttonClass}>
          Preview
        </Link>
        <Link id="wd-quiz-edit" href={`${quizPath}/edit`} className={buttonClass}>
          <FaPencilAlt /> Edit
        </Link>
      </div>
      <hr className="mb-4" />
      <h1 id="wd-quiz-title" className="mb-6 text-3xl font-semibold">
        {quiz.title}
      </h1>
      <table id="wd-quiz-properties" className="mb-8">
        <tbody>
          {properties.map(([label, value]) => (
            <tr key={label}>
              <th className="py-1 pe-4 text-right align-top font-semibold">{label}</th>
              <td className="py-1">{value}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <table id="wd-quiz-dates" className="w-full text-left">
        <thead>
          <tr className="border-b border-neutral-400">
            <th className="py-2">Due</th>
            <th className="py-2">For</th>
            <th className="py-2">Available from</th>
            <th className="py-2">Until</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-b border-neutral-300">
            <td className="py-2">{formatDate(quiz.dueDate) || "-"}</td>
            <td className="py-2">Everyone</td>
            <td className="py-2">{formatDate(quiz.availableDate) || "-"}</td>
            <td className="py-2">{formatDate(quiz.untilDate) || "-"}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
