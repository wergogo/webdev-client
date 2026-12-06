"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import axios from "axios";
import { FaExclamationCircle, FaPencilAlt } from "react-icons/fa";
import QuestionCard from "./QuestionCard";
import AttemptResults from "./AttemptResults";
import HtmlContent from "./HtmlContent";
import * as client from "./client";
import { canShowCorrectAnswers, formatDate } from "./utils";
import type { Quiz, QuizAttempt } from "../../../store/quizzesStore";

function shuffle<T>(items: T[]) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const prepareQuestions = (quiz: Quiz) =>
  quiz.shuffleAnswers
    ? quiz.questions.map((question) => ({
        ...question,
        choices: shuffle(question.choices),
      }))
    : quiz.questions;

const formatTime = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

const buttonClass =
  "inline-flex items-center gap-2 rounded border border-neutral-300 bg-neutral-100 px-3 py-1.5 text-neutral-900 no-underline";

export default function QuizTaker({
  quiz,
  preview,
}: {
  quiz: Quiz;
  preview: boolean;
}) {
  const [questions] = useState(() => prepareQuestions(quiz));
  const [startedAt, setStartedAt] = useState(() => new Date().toISOString());
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [current, setCurrent] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(quiz.timeLimit * 60);
  const [attempt, setAttempt] = useState<QuizAttempt | null>(null);
  const [error, setError] = useState("");
  const timeUp = quiz.timeLimit > 0 && secondsLeft === 0;
  const quizPath = `/courses/${quiz.course}/quizzes/${quiz._id}`;
  const canGoBack = !quiz.lockQuestionsAfterAnswering;

  useEffect(() => {
    if (!quiz.timeLimit || attempt) return;
    const timer = setInterval(
      () => setSecondsLeft((seconds) => Math.max(seconds - 1, 0)),
      1000,
    );
    return () => clearInterval(timer);
  }, [quiz.timeLimit, attempt]);

  const answer = (questionId: string, value: string) =>
    setAnswers((previous) => ({ ...previous, [questionId]: value }));

  const submit = async () => {
    try {
      setAttempt(await client.submitAttempt(quiz._id, answers));
    } catch (e) {
      setError(
        axios.isAxiosError(e)
          ? (e.response?.data?.message ?? e.message)
          : "Unable to submit the quiz",
      );
    }
  };

  const startOver = () => {
    setStartedAt(new Date().toISOString());
    setAnswers({});
    setCurrent(0);
    setSecondsLeft(quiz.timeLimit * 60);
    setAttempt(null);
  };

  const previewBanner = preview && (
    <div className="mb-3 flex items-center gap-2 rounded bg-red-50 px-4 py-3 text-red-700">
      <FaExclamationCircle /> This is a preview of the published version of the quiz
    </div>
  );

  const keepEditing = (
    <Link
      id="wd-keep-editing"
      href={`${quizPath}/edit?tab=questions`}
      className={buttonClass}
    >
      <FaPencilAlt /> Keep Editing This Quiz
    </Link>
  );

  if (attempt) {
    return (
      <div id="wd-quiz-taker" className="max-w-4xl">
        <h1 className="mb-3 text-3xl font-semibold">{quiz.title}</h1>
        {previewBanner}
        <AttemptResults
          quiz={quiz}
          attempt={attempt}
          showCorrectAnswers={preview || canShowCorrectAnswers(quiz, new Date())}
        />
        <div className="flex gap-2">
          {preview ? (
            <>
              <button
                type="button"
                id="wd-preview-again"
                onClick={startOver}
                className={buttonClass}
              >
                Preview Again
              </button>
              {keepEditing}
            </>
          ) : (
            <Link id="wd-back-to-quiz" href={quizPath} className={buttonClass}>
              Back to Quiz
            </Link>
          )}
        </div>
      </div>
    );
  }

  return (
    <div id="wd-quiz-taker" className="max-w-4xl">
      <h1 className="mb-3 text-3xl font-semibold">{quiz.title}</h1>
      {previewBanner}
      <div className="mb-3 flex flex-wrap justify-between gap-2">
        <span>Started: {formatDate(startedAt)}</span>
        {quiz.timeLimit > 0 && (
          <span
            id="wd-time-remaining"
            className={timeUp ? "font-semibold text-red-700" : ""}
          >
            Time remaining: {formatTime(secondsLeft)}
          </span>
        )}
      </div>
      <h2 className="mb-2 text-2xl font-semibold">Quiz Instructions</h2>
      <HtmlContent html={quiz.description} className="mb-3" />
      <hr className="mb-4" />
      {timeUp && (
        <p className="text-red-700">
          Time is up. Your answers are locked, please submit the quiz.
        </p>
      )}
      {questions.length === 0 && <p>This quiz has no questions yet.</p>}
      {questions.map((question, index) =>
        quiz.oneQuestionAtATime && index !== current ? null : (
          <QuestionCard
            key={question._id}
            heading={`Question ${index + 1}`}
            question={question}
            answer={answers[question._id]}
            onAnswer={
              timeUp ? undefined : (value) => answer(question._id, value)
            }
          />
        ),
      )}
      {quiz.oneQuestionAtATime && questions.length > 1 && (
        <div className="mb-4 flex justify-between">
          <div>
            {canGoBack && current > 0 && (
              <button
                type="button"
                id="wd-previous-question"
                onClick={() => setCurrent(current - 1)}
                className={buttonClass}
              >
                ◂ Previous
              </button>
            )}
          </div>
          <div>
            {current < questions.length - 1 && (
              <button
                type="button"
                id="wd-next-question"
                onClick={() => setCurrent(current + 1)}
                className={buttonClass}
              >
                Next ▸
              </button>
            )}
          </div>
        </div>
      )}
      {error && <p className="text-red-700">{error}</p>}
      <div className="mb-6 flex justify-end rounded border border-neutral-300 p-4">
        <button
          type="button"
          id="wd-submit-quiz"
          onClick={submit}
          className={buttonClass}
        >
          Submit Quiz
        </button>
      </div>
      {preview && <div className="mb-6">{keepEditing}</div>}
      {quiz.oneQuestionAtATime && canGoBack && questions.length > 1 && (
        <div id="wd-question-links">
          <h3 className="mb-2 text-xl">Questions</h3>
          <ul className="m-0 list-none p-0">
            {questions.map((question, index) => (
              <li key={question._id} className="mb-1">
                <button
                  type="button"
                  onClick={() => setCurrent(index)}
                  className={`border-0 bg-transparent p-0 text-red-600 ${
                    index === current ? "font-semibold" : ""
                  }`}
                >
                  Question {index + 1}
                  {answers[question._id] ? "" : " (not answered)"}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
