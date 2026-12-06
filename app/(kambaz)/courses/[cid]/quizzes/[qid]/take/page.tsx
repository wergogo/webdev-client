"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import QuizTaker from "../../QuizTaker";
import * as client from "../../client";
import { allowedAttempts, availability } from "../../utils";
import type { Quiz } from "../../../../../store/quizzesStore";

export default function TakeQuiz() {
  const { qid } = useParams();
  const quizId = String(qid);
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [attemptsUsed, setAttemptsUsed] = useState(0);
  const [accessCode, setAccessCode] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      const loaded: Quiz = await client.findQuizById(quizId);
      const attempts = await client.findMyAttemptsForQuiz(quizId);
      setQuiz(loaded);
      setAttemptsUsed(attempts.length);
      setUnlocked(!loaded.accessCode);
    };
    load();
  }, [quizId]);

  if (!quiz) return <p>Loading quiz…</p>;

  const quizPath = `/courses/${quiz.course}/quizzes/${quiz._id}`;
  if (
    attemptsUsed >= allowedAttempts(quiz) ||
    availability(quiz, new Date()) !== "Available"
  ) {
    return (
      <div id="wd-take-quiz-blocked">
        <p>You can not take this quiz right now.</p>
        <Link href={quizPath}>Back to Quiz</Link>
      </div>
    );
  }

  const checkAccessCode = () => {
    if (accessCode === quiz.accessCode) {
      setUnlocked(true);
    } else {
      setError("Incorrect access code");
    }
  };

  if (!unlocked) {
    return (
      <div id="wd-access-code-screen" className="max-w-sm">
        <h1 className="mb-3 text-3xl font-semibold">{quiz.title}</h1>
        <label htmlFor="wd-access-code-input" className="mb-1 block">
          This quiz requires an access code
        </label>
        <input
          id="wd-access-code-input"
          value={accessCode}
          onChange={(e) => setAccessCode(e.target.value)}
          className="mb-2 w-full rounded border border-neutral-300 px-3 py-2"
        />
        {error && <p className="text-red-700">{error}</p>}
        <button
          type="button"
          id="wd-access-code-begin"
          onClick={checkAccessCode}
          className="rounded bg-red-600 px-3 py-1.5 text-white"
        >
          Begin
        </button>
      </div>
    );
  }

  return <QuizTaker quiz={quiz} preview={false} />;
}
