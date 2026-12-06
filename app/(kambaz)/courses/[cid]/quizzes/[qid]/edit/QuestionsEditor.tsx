import { useState } from "react";
import { FaPencilAlt, FaPlus, FaTrash } from "react-icons/fa";
import QuestionEditor from "./QuestionEditor";
import QuestionCard from "../../QuestionCard";
import { QUESTION_TYPES, newQuestion } from "../../utils";
import type { Question, Quiz } from "../../../../../store/quizzesStore";

export default function QuestionsEditor({
  quiz,
  setQuiz,
}: {
  quiz: Quiz;
  setQuiz: (quiz: Quiz) => void;
}) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newQuestionId, setNewQuestionId] = useState<string | null>(null);

  const setQuestions = (questions: Question[]) => setQuiz({ ...quiz, questions });

  const addQuestion = () => {
    const question = newQuestion();
    setQuestions([...quiz.questions, question]);
    setEditingId(question._id);
    setNewQuestionId(question._id);
  };

  const editQuestion = (questionId: string) => {
    setEditingId(questionId);
    setNewQuestionId(null);
  };

  const saveQuestion = (question: Question) => {
    setQuestions(quiz.questions.map((q) => (q._id === question._id ? question : q)));
    setEditingId(null);
    setNewQuestionId(null);
  };

  const removeQuestion = (questionId: string) =>
    setQuestions(quiz.questions.filter((q) => q._id !== questionId));

  const cancelEdit = (questionId: string) => {
    if (questionId === newQuestionId) {
      removeQuestion(questionId);
    }
    setEditingId(null);
    setNewQuestionId(null);
  };

  return (
    <div id="wd-quiz-questions-editor">
      {quiz.questions.length === 0 && (
        <p id="wd-no-questions" className="text-neutral-600">
          This quiz has no questions yet. Click New Question to add one.
        </p>
      )}
      {quiz.questions.map((question) =>
        question._id === editingId ? (
          <QuestionEditor
            key={question._id}
            question={question}
            onSave={saveQuestion}
            onCancel={() => cancelEdit(question._id)}
          />
        ) : (
          <QuestionCard
            key={question._id}
            heading={`${question.title} (${QUESTION_TYPES[question.type]})`}
            question={question}
            showCorrectAnswer
            actions={
              <>
                <FaPencilAlt
                  className="wd-edit-question cursor-pointer text-blue-600"
                  title="Edit question"
                  onClick={() => editQuestion(question._id)}
                />
                <FaTrash
                  className="wd-delete-question cursor-pointer text-red-600"
                  title="Delete question"
                  onClick={() => removeQuestion(question._id)}
                />
              </>
            }
          />
        ),
      )}
      <div className="text-center">
        <button
          type="button"
          id="wd-new-question"
          onClick={addQuestion}
          className="inline-flex items-center gap-2 rounded border border-neutral-300 bg-neutral-100 px-4 py-2"
        >
          <FaPlus /> New Question
        </button>
      </div>
    </div>
  );
}
