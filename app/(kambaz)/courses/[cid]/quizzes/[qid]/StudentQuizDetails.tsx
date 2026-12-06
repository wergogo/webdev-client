import Link from "next/link";
import AttemptResults from "../AttemptResults";
import HtmlContent from "../HtmlContent";
import {
  allowedAttempts,
  availability,
  canShowCorrectAnswers,
  formatDate,
  quizPoints,
} from "../utils";
import type { Quiz, QuizAttempt } from "../../../../store/quizzesStore";

export default function StudentQuizDetails({
  quiz,
  attempts,
}: {
  quiz: Quiz;
  attempts: QuizAttempt[];
}) {
  const now = new Date();
  const lastAttempt = attempts[attempts.length - 1];
  const attemptsLeft = allowedAttempts(quiz) - attempts.length;
  const status = availability(quiz, now);
  const canStart = attemptsLeft > 0 && status === "Available";
  const facts: [string, string | number][] = [
    ["Due", formatDate(quiz.dueDate) || "No due date"],
    ["Points", quizPoints(quiz)],
    ["Questions", quiz.questions.length],
    ["Time Limit", quiz.timeLimit ? `${quiz.timeLimit} Minutes` : "No time limit"],
    ["Allowed Attempts", allowedAttempts(quiz)],
    ["Attempts Used", attempts.length],
    ["Availability", status],
  ];
  return (
    <div id="wd-quiz-details" className="max-w-4xl">
      <h1 id="wd-quiz-title" className="mb-3 text-3xl font-semibold">
        {quiz.title}
      </h1>
      <HtmlContent html={quiz.description} className="mb-4" />
      <table id="wd-quiz-facts" className="mb-6">
        <tbody>
          {facts.map(([label, value]) => (
            <tr key={label}>
              <th className="py-1 pe-4 text-right font-semibold">{label}</th>
              <td className="py-1">{value}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {canStart ? (
        <Link
          id="wd-start-quiz"
          href={`/courses/${quiz.course}/quizzes/${quiz._id}/take`}
          className="mb-8 inline-block rounded bg-red-600 px-4 py-2 text-white no-underline"
        >
          {attempts.length > 0 ? "Retake Quiz" : "Start Quiz"}
        </Link>
      ) : (
        <p id="wd-quiz-unavailable" className="mb-8 font-semibold">
          {attemptsLeft <= 0
            ? "You have used all of your attempts for this quiz."
            : status}
        </p>
      )}
      {lastAttempt && (
        <>
          <h2 className="mb-3 text-2xl font-semibold">Last Attempt</h2>
          <AttemptResults
            quiz={quiz}
            attempt={lastAttempt}
            showCorrectAnswers={canShowCorrectAnswers(quiz, now)}
          />
        </>
      )}
    </div>
  );
}
