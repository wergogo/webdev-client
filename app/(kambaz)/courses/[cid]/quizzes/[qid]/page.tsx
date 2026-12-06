"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import FacultyQuizDetails from "./FacultyQuizDetails";
import StudentQuizDetails from "./StudentQuizDetails";
import * as client from "../client";
import type { Quiz, QuizAttempt } from "../../../../store/quizzesStore";
import { useAccountContext } from "../../../../account/AccountContext";

export default function QuizDetails() {
  const { qid } = useParams();
  const quizId = String(qid);
  const { currentUser } = useAccountContext();
  const isStudent = currentUser?.role === "STUDENT";
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [attempts, setAttempts] = useState<QuizAttempt[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        setQuiz(await client.findQuizById(quizId));
        if (isStudent) {
          setAttempts(await client.findMyAttemptsForQuiz(quizId));
        }
      } catch {
        setError("Unable to load this quiz.");
      }
    };
    load();
  }, [quizId, isStudent]);

  if (!quiz) return <p>{error || "Loading quiz…"}</p>;
  return isStudent ? (
    <StudentQuizDetails quiz={quiz} attempts={attempts} />
  ) : (
    <FacultyQuizDetails quiz={quiz} />
  );
}
