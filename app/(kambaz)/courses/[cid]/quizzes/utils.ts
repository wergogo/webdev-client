import type { Question, QuestionType, Quiz } from "../../../store/quizzesStore";

export const QUIZ_TYPES: Record<string, string> = {
  GRADED_QUIZ: "Graded Quiz",
  PRACTICE_QUIZ: "Practice Quiz",
  GRADED_SURVEY: "Graded Survey",
  UNGRADED_SURVEY: "Ungraded Survey",
};

export const ASSIGNMENT_GROUPS: Record<string, string> = {
  QUIZZES: "Quizzes",
  EXAMS: "Exams",
  ASSIGNMENTS: "Assignments",
  PROJECT: "Project",
};

export const SHOW_CORRECT_ANSWERS: Record<string, string> = {
  IMMEDIATELY: "Immediately",
  AFTER_DUE_DATE: "After the due date",
  NEVER: "Never",
};

export const QUESTION_TYPES: Record<QuestionType, string> = {
  MULTIPLE_CHOICE: "Multiple Choice",
  TRUE_FALSE: "True/False",
  FILL_IN_BLANK: "Fill in the Blank",
};

export type QuizSort = "title" | "dueDate" | "availableDate";

export const newId = () => crypto.randomUUID();

export const newQuestion = (): Question => ({
  _id: newId(),
  type: "MULTIPLE_CHOICE",
  title: "New Question",
  points: 1,
  question: "",
  choices: [
    { _id: newId(), text: "", correct: true },
    { _id: newId(), text: "", correct: false },
  ],
  correctAnswer: true,
  possibleAnswers: [""],
});

export const quizPoints = (quiz: Quiz) =>
  quiz.questions.reduce((sum, question) => sum + question.points, 0);

export const allowedAttempts = (quiz: Quiz) =>
  quiz.multipleAttempts ? quiz.howManyAttempts : 1;

export const yesNo = (value: boolean) => (value ? "Yes" : "No");

export function formatDate(value?: string | null) {
  if (!value) return "";
  const date = new Date(value);
  const day = date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  const time = date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
  return `${day} at ${time}`;
}

export function availability(quiz: Quiz, now: Date) {
  if (quiz.untilDate && now > new Date(quiz.untilDate)) {
    return "Closed";
  }
  if (quiz.availableDate && now < new Date(quiz.availableDate)) {
    return `Not available until ${formatDate(quiz.availableDate)}`;
  }
  return "Available";
}

export function canShowCorrectAnswers(quiz: Quiz, now: Date) {
  if (quiz.showCorrectAnswers === "NEVER") return false;
  if (quiz.showCorrectAnswers === "AFTER_DUE_DATE") {
    return !!quiz.dueDate && now > new Date(quiz.dueDate);
  }
  return true;
}

export function toInputDate(value?: string | null) {
  if (!value) return "";
  const date = new Date(value);
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 16);
}

export const fromInputDate = (value: string) =>
  value ? new Date(value).toISOString() : "";

export function sortQuizzes(quizzes: Quiz[], sortBy: QuizSort) {
  const time = (value?: string | null) =>
    value ? new Date(value).getTime() : Number.MAX_SAFE_INTEGER;
  return [...quizzes].sort((a, b) =>
    sortBy === "title"
      ? a.title.localeCompare(b.title)
      : time(a[sortBy]) - time(b[sortBy]),
  );
}
