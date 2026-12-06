import type { ReactNode } from "react";
import RichTextEditor from "../../RichTextEditor";
import {
  ASSIGNMENT_GROUPS,
  QUIZ_TYPES,
  SHOW_CORRECT_ANSWERS,
  fromInputDate,
  quizPoints,
  toInputDate,
} from "../../utils";
import type { Quiz } from "../../../../../store/quizzesStore";

const inputClass = "w-full rounded border border-neutral-300 bg-white px-3 py-2";

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor?: string;
  children: ReactNode;
}) {
  return (
    <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:gap-4">
      <label
        htmlFor={htmlFor}
        className="text-sm sm:w-44 sm:shrink-0 sm:pt-2 sm:text-right"
      >
        {label}
      </label>
      <div className="flex-1">{children}</div>
    </div>
  );
}

function Checkbox({
  id,
  label,
  checked,
  onChange,
}: {
  id: string;
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label htmlFor={id} className="mb-2 flex items-center gap-2">
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
      {label}
    </label>
  );
}

function Options({
  id,
  value,
  labels,
  onChange,
}: {
  id: string;
  value: string;
  labels: Record<string, string>;
  onChange: (value: string) => void;
}) {
  return (
    <select
      id={id}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={inputClass}
    >
      {Object.entries(labels).map(([option, label]) => (
        <option key={option} value={option}>
          {label}
        </option>
      ))}
    </select>
  );
}

export default function DetailsEditor({
  quiz,
  setQuiz,
}: {
  quiz: Quiz;
  setQuiz: (quiz: Quiz) => void;
}) {
  const update = (changes: Partial<Quiz>) => setQuiz({ ...quiz, ...changes });
  return (
    <div id="wd-quiz-details-editor">
      <input
        id="wd-quiz-title-input"
        value={quiz.title}
        onChange={(e) => update({ title: e.target.value })}
        className={`${inputClass} mb-4`}
      />
      <label htmlFor="wd-quiz-description" className="mb-1 block">
        Quiz Instructions:
      </label>
      <RichTextEditor
        id="wd-quiz-description"
        value={quiz.description}
        onChange={(description) => update({ description })}
      />
      <Field label="Quiz Type" htmlFor="wd-quiz-type">
        <Options
          id="wd-quiz-type"
          value={quiz.quizType}
          labels={QUIZ_TYPES}
          onChange={(quizType) => update({ quizType })}
        />
      </Field>
      <Field label="Points">
        <p id="wd-quiz-points" className="m-0 pt-2">
          {quizPoints(quiz)}
        </p>
      </Field>
      <Field label="Assignment Group" htmlFor="wd-assignment-group">
        <Options
          id="wd-assignment-group"
          value={quiz.assignmentGroup}
          labels={ASSIGNMENT_GROUPS}
          onChange={(assignmentGroup) => update({ assignmentGroup })}
        />
      </Field>
      <Field label="Show Correct Answers" htmlFor="wd-show-correct-answers">
        <Options
          id="wd-show-correct-answers"
          value={quiz.showCorrectAnswers}
          labels={SHOW_CORRECT_ANSWERS}
          onChange={(showCorrectAnswers) => update({ showCorrectAnswers })}
        />
      </Field>
      <Field label="Access Code" htmlFor="wd-access-code">
        <input
          id="wd-access-code"
          value={quiz.accessCode}
          onChange={(e) => update({ accessCode: e.target.value })}
          placeholder="No access code"
          className={inputClass}
        />
      </Field>
      <Field label="Options">
        <Checkbox
          id="wd-shuffle-answers"
          label="Shuffle Answers"
          checked={quiz.shuffleAnswers}
          onChange={(shuffleAnswers) => update({ shuffleAnswers })}
        />
        <div className="mb-2 flex items-center gap-2">
          <Checkbox
            id="wd-time-limit"
            label="Time Limit"
            checked={quiz.timeLimit > 0}
            onChange={(checked) => update({ timeLimit: checked ? 20 : 0 })}
          />
          <input
            id="wd-time-limit-minutes"
            type="number"
            min={1}
            value={quiz.timeLimit || ""}
            disabled={!quiz.timeLimit}
            onChange={(e) => update({ timeLimit: Number(e.target.value) })}
            className="mb-2 w-20 rounded border border-neutral-300 px-2 py-1"
          />
          <span className="mb-2">Minutes</span>
        </div>
        <div className="mb-2 rounded border border-neutral-300 p-3">
          <Checkbox
            id="wd-multiple-attempts"
            label="Allow Multiple Attempts"
            checked={quiz.multipleAttempts}
            onChange={(multipleAttempts) => update({ multipleAttempts })}
          />
          {quiz.multipleAttempts && (
            <label htmlFor="wd-how-many-attempts" className="flex items-center gap-2">
              How Many Attempts
              <input
                id="wd-how-many-attempts"
                type="number"
                min={1}
                value={quiz.howManyAttempts}
                onChange={(e) =>
                  update({ howManyAttempts: Number(e.target.value) })
                }
                className="w-20 rounded border border-neutral-300 px-2 py-1"
              />
            </label>
          )}
        </div>
        <Checkbox
          id="wd-one-question-at-a-time"
          label="One Question at a Time"
          checked={quiz.oneQuestionAtATime}
          onChange={(oneQuestionAtATime) => update({ oneQuestionAtATime })}
        />
        <Checkbox
          id="wd-webcam-required"
          label="Webcam Required"
          checked={quiz.webcamRequired}
          onChange={(webcamRequired) => update({ webcamRequired })}
        />
        <Checkbox
          id="wd-lock-questions"
          label="Lock Questions After Answering"
          checked={quiz.lockQuestionsAfterAnswering}
          onChange={(lockQuestionsAfterAnswering) =>
            update({ lockQuestionsAfterAnswering })
          }
        />
      </Field>
      <Field label="Assign">
        <div className="rounded border border-neutral-300 p-4">
          <p className="mb-1 font-semibold">Assign to</p>
          <p className="mb-4">Everyone</p>
          <label htmlFor="wd-quiz-due" className="mb-1 block font-semibold">
            Due
          </label>
          <input
            id="wd-quiz-due"
            type="datetime-local"
            value={toInputDate(quiz.dueDate)}
            onChange={(e) => update({ dueDate: fromInputDate(e.target.value) })}
            className={`${inputClass} mb-4`}
          />
          <div className="flex flex-col gap-4 sm:flex-row">
            <div className="flex-1">
              <label htmlFor="wd-quiz-available" className="mb-1 block font-semibold">
                Available from
              </label>
              <input
                id="wd-quiz-available"
                type="datetime-local"
                value={toInputDate(quiz.availableDate)}
                onChange={(e) =>
                  update({ availableDate: fromInputDate(e.target.value) })
                }
                className={inputClass}
              />
            </div>
            <div className="flex-1">
              <label htmlFor="wd-quiz-until" className="mb-1 block font-semibold">
                Until
              </label>
              <input
                id="wd-quiz-until"
                type="datetime-local"
                value={toInputDate(quiz.untilDate)}
                onChange={(e) => update({ untilDate: fromInputDate(e.target.value) })}
                className={inputClass}
              />
            </div>
          </div>
        </div>
      </Field>
    </div>
  );
}
