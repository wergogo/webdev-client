"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import QuizTaker from "../../QuizTaker";
import * as client from "../../client";
import type { Quiz } from "../../../../../store/quizzesStore";
import { useAccountContext } from "../../../../../account/AccountContext";

export default function QuizPreview() {
  const { qid } = useParams();
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const { currentUser } = useAccountContext();

  useEffect(() => {
    const load = async () => {
      setQuiz(await client.findQuizById(String(qid)));
    };
    load();
  }, [qid]);

  if (currentUser?.role === "STUDENT") {
    return <p>Only faculty can preview quizzes.</p>;
  }
  if (!quiz) return <p>Loading quiz…</p>;
  return <QuizTaker quiz={quiz} preview />;
}
