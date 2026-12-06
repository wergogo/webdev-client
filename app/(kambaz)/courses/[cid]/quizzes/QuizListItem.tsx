import type { ReactNode } from "react";
import Link from "next/link";
import { FaBan, FaCheckCircle } from "react-icons/fa";
import { IoRocketOutline } from "react-icons/io5";
import { availability, formatDate, quizPoints } from "./utils";
import type { Quiz } from "../../../store/quizzesStore";

export default function QuizListItem({
  quiz,
  now,
  score,
  canEdit,
  onTogglePublish,
  menu,
}: {
  quiz: Quiz;
  now: Date;
  score: string;
  canEdit: boolean;
  onTogglePublish: () => void;
  menu: ReactNode;
}) {
  return (
    <li className="wd-quiz-list-item flex items-center gap-3 border-t border-neutral-300 border-l-[3px] border-l-green-600 bg-white p-3">
      <IoRocketOutline
        className={`shrink-0 text-2xl ${
          quiz.published ? "text-green-700" : "text-neutral-400"
        }`}
      />
      <div className="min-w-0 flex-1">
        <Link
          href={`/courses/${quiz.course}/quizzes/${quiz._id}`}
          className="wd-quiz-link font-semibold text-neutral-900 no-underline"
        >
          {quiz.title}
        </Link>
        <div className="wd-quiz-info mt-1 text-sm text-neutral-600">
          <b>{availability(quiz, now)}</b>
          <span className="mx-2">|</span>
          <b>Due</b> {formatDate(quiz.dueDate) || "No due date"}
          <span className="mx-2">|</span>
          {quizPoints(quiz)} pts
          <span className="mx-2">|</span>
          {quiz.questions.length} Questions
          {score && (
            <>
              <span className="mx-2">|</span>
              <b>Score</b> {score}
            </>
          )}
        </div>
      </div>
      {canEdit && (
        <>
          <button
            type="button"
            onClick={onTogglePublish}
            title={quiz.published ? "Published, click to unpublish" : "Unpublished, click to publish"}
            className="wd-quiz-publish border-0 bg-transparent text-xl"
          >
            {quiz.published ? (
              <FaCheckCircle className="text-green-600" />
            ) : (
              <FaBan className="text-neutral-500" />
            )}
          </button>
          {menu}
        </>
      )}
    </li>
  );
}
