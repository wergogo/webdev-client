"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { FaBan, FaCheckCircle } from "react-icons/fa";
import DetailsEditor from "./DetailsEditor";
import QuestionsEditor from "./QuestionsEditor";
import * as client from "../../client";
import { quizPoints } from "../../utils";
import { useQuizzesStore, type Quiz } from "../../../../../store/quizzesStore";

const TABS = [
  { id: "details", label: "Details" },
  { id: "questions", label: "Questions" },
];

export default function QuizEditor() {
  const { cid, qid } = useParams();
  const quizzesPath = `/courses/${cid}/quizzes`;
  const searchParams = useSearchParams();
  const [tab, setTab] = useState(
    searchParams.get("tab") === "questions" ? "questions" : "details",
  );
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const updateQuiz = useQuizzesStore((state) => state.updateQuiz);
  const router = useRouter();

  useEffect(() => {
    const load = async () => {
      setQuiz(await client.findQuizById(String(qid)));
    };
    load();
  }, [qid]);

  const save = async (publish: boolean) => {
    if (!quiz) return;
    const saved = await client.updateQuiz(
      publish ? { ...quiz, published: true } : quiz,
    );
    updateQuiz(saved);
    router.push(publish ? quizzesPath : `${quizzesPath}/${saved._id}`);
  };

  if (!quiz) return <p>Loading quiz…</p>;
  return (
    <div id="wd-quiz-editor" className="max-w-4xl">
      <div className="mb-3 flex items-center justify-end gap-4 text-lg">
        <span id="wd-quiz-editor-points">Points {quizPoints(quiz)}</span>
        {quiz.published ? (
          <span className="text-green-700">
            <FaCheckCircle className="me-1 inline" /> Published
          </span>
        ) : (
          <span className="text-neutral-500">
            <FaBan className="me-1 inline" /> Not Published
          </span>
        )}
      </div>
      <div className="mb-4 flex border-b border-neutral-300">
        {TABS.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            id={`wd-quiz-${id}-tab`}
            onClick={() => setTab(id)}
            className={
              tab === id
                ? "-mb-px rounded-t border border-neutral-300 border-b-white bg-white px-4 py-2 text-neutral-900"
                : "border-0 bg-transparent px-4 py-2 text-red-600"
            }
          >
            {label}
          </button>
        ))}
      </div>
      {tab === "details" ? (
        <DetailsEditor quiz={quiz} setQuiz={setQuiz} />
      ) : (
        <QuestionsEditor quiz={quiz} setQuiz={setQuiz} />
      )}
      <hr className="my-4" />
      <div className="flex justify-end gap-2">
        <Link
          id="wd-quiz-cancel"
          href={quizzesPath}
          className="rounded border border-neutral-300 bg-neutral-100 px-3 py-1.5 text-neutral-900 no-underline"
        >
          Cancel
        </Link>
        {tab === "details" && (
          <button
            type="button"
            id="wd-quiz-save-publish"
            onClick={() => save(true)}
            className="rounded border border-neutral-300 bg-neutral-100 px-3 py-1.5"
          >
            Save and Publish
          </button>
        )}
        <button
          type="button"
          id="wd-quiz-save"
          onClick={() => save(false)}
          className="rounded border border-red-600 bg-red-600 px-3 py-1.5 text-white"
        >
          Save
        </button>
      </div>
    </div>
  );
}
