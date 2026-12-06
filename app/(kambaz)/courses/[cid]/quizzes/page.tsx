"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { FaCaretDown, FaCaretRight, FaPlus, FaSearch } from "react-icons/fa";
import QuizListItem from "./QuizListItem";
import QuizContextMenu from "./QuizContextMenu";
import * as client from "./client";
import * as coursesClient from "../../client";
import { sortQuizzes, type QuizSort } from "./utils";
import {
  useQuizzesStore,
  type Quiz,
  type QuizAttempt,
} from "../../../store/quizzesStore";
import type { Course } from "../../../store/coursesStore";
import { useAccountContext } from "../../../account/AccountContext";

export default function Quizzes() {
  const { cid } = useParams();
  const courseId = String(cid);
  const router = useRouter();
  const { currentUser } = useAccountContext();
  const isStudent = currentUser?.role === "STUDENT";
  const quizzes = useQuizzesStore((state) => state.quizzes);
  const setQuizzes = useQuizzesStore((state) => state.setQuizzes);
  const addQuiz = useQuizzesStore((state) => state.addQuiz);
  const updateQuiz = useQuizzesStore((state) => state.updateQuiz);
  const deleteQuiz = useQuizzesStore((state) => state.deleteQuiz);
  const [attempts, setAttempts] = useState<QuizAttempt[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<QuizSort>("title");
  const [collapsed, setCollapsed] = useState(false);
  const now = new Date();

  useEffect(() => {
    const load = async () => {
      setQuizzes(await client.findQuizzesForCourse(courseId));
      if (isStudent) {
        setAttempts(await client.findMyAttempts());
      } else {
        setCourses(await coursesClient.findMyCourses());
      }
    };
    load();
  }, [courseId, isStudent, setQuizzes]);

  const onAddQuiz = async () => {
    const quiz = await client.createQuiz(courseId);
    addQuiz(quiz);
    router.push(`/courses/${courseId}/quizzes/${quiz._id}/edit`);
  };

  const onTogglePublish = async (quiz: Quiz) => {
    updateQuiz(await client.updateQuiz({ ...quiz, published: !quiz.published }));
  };

  const onDeleteQuiz = async (quizId: string) => {
    await client.deleteQuiz(quizId);
    deleteQuiz(quizId);
  };

  const onCopyQuiz = async (quiz: Quiz, targetCourseId: string) => {
    const copy = await client.createQuiz(targetCourseId, {
      ...quiz,
      published: false,
    });
    if (targetCourseId === courseId) {
      addQuiz(copy);
    }
  };

  const lastScore = (quizId: string) => {
    const quizAttempts = attempts.filter((attempt) => attempt.quiz === quizId);
    const last = quizAttempts[quizAttempts.length - 1];
    return last ? `${last.score} / ${last.totalPoints}` : "";
  };

  const shownQuizzes = sortQuizzes(
    quizzes.filter((quiz) =>
      quiz.title.toLowerCase().includes(search.toLowerCase()),
    ),
    sortBy,
  );

  return (
    <div id="wd-quizzes">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="relative">
          <FaSearch className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-neutral-500" />
          <input
            id="wd-search-quiz"
            placeholder="Search for Quiz"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="rounded border border-neutral-300 py-1.5 pr-3 pl-9 text-sm"
          />
        </div>
        {!isStudent && (
          <button
            type="button"
            id="wd-add-quiz"
            onClick={onAddQuiz}
            className="inline-flex items-center gap-1 rounded bg-red-600 px-3 py-1.5 text-sm font-medium text-white"
          >
            <FaPlus /> Quiz
          </button>
        )}
      </div>
      <hr className="mb-4" />
      {quizzes.length === 0 ? (
        <p id="wd-quizzes-empty" className="text-neutral-600">
          {isStudent
            ? "There are no quizzes available in this course yet."
            : "This course has no quizzes yet. Click the + Quiz button to add one."}
        </p>
      ) : (
        <div className="border border-neutral-300">
          <button
            type="button"
            id="wd-quizzes-group"
            onClick={() => setCollapsed(!collapsed)}
            className="flex w-full items-center gap-2 border-0 bg-neutral-200 p-3 text-left text-lg font-semibold"
          >
            {collapsed ? <FaCaretRight /> : <FaCaretDown />} Assignment Quizzes
          </button>
          {!collapsed && (
            <ul id="wd-quiz-list" className="m-0 list-none p-0">
              {shownQuizzes.map((quiz) => (
                <QuizListItem
                  key={quiz._id}
                  quiz={quiz}
                  now={now}
                  score={lastScore(quiz._id)}
                  canEdit={!isStudent}
                  onTogglePublish={() => onTogglePublish(quiz)}
                  menu={
                    <QuizContextMenu
                      published={quiz.published}
                      courses={courses}
                      onEdit={() =>
                        router.push(`/courses/${courseId}/quizzes/${quiz._id}`)
                      }
                      onDelete={() => onDeleteQuiz(quiz._id)}
                      onTogglePublish={() => onTogglePublish(quiz)}
                      onSort={setSortBy}
                      onCopy={(targetCourseId) => onCopyQuiz(quiz, targetCourseId)}
                    />
                  }
                />
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
