import { useState } from "react";
import RichTextEditor from "../../RichTextEditor";
import MultipleChoiceEditor from "./MultipleChoiceEditor";
import TrueFalseEditor from "./TrueFalseEditor";
import FillInBlankEditor from "./FillInBlankEditor";
import { QUESTION_TYPES } from "../../utils";
import type { Question, QuestionType } from "../../../../../store/quizzesStore";

const INSTRUCTIONS: Record<QuestionType, string> = {
  MULTIPLE_CHOICE:
    "Enter your question and multiple answers, then select the one correct answer.",
  TRUE_FALSE:
    "Enter your question text, then select if True or False is the correct answer.",
  FILL_IN_BLANK:
    "Enter your question text, then define all possible correct answers for the blank. Students will see the question followed by a small text box to type their answer.",
};

export default function QuestionEditor({
  question,
  onSave,
  onCancel,
}: {
  question: Question;
  onSave: (question: Question) => void;
  onCancel: () => void;
}) {
  const [draft, setDraft] = useState<Question>(question);
  const [error, setError] = useState("");

  const update = (changes: Partial<Question>) =>
    setDraft((current) => ({ ...current, ...changes }));

  const save = () => {
    if (
      draft.type === "MULTIPLE_CHOICE" &&
      !draft.choices.some((choice) => choice.correct)
    ) {
      setError("Select the correct answer.");
      return;
    }
    if (
      draft.type === "FILL_IN_BLANK" &&
      !draft.possibleAnswers.some((answer) => answer.trim())
    ) {
      setError("Add at least one possible answer.");
      return;
    }
    onSave(draft);
  };

  return (
    <div className="wd-question-editor mb-4 rounded border border-neutral-300 bg-white">
      <div className="flex flex-wrap items-center gap-2 border-b border-neutral-300 p-3">
        <input
          id="wd-question-title"
          value={draft.title}
          onChange={(e) => update({ title: e.target.value })}
          placeholder="Question title"
          className="rounded border border-neutral-300 px-3 py-2"
        />
        <select
          id="wd-question-type"
          value={draft.type}
          onChange={(e) => update({ type: e.target.value as QuestionType })}
          className="rounded border border-neutral-300 bg-white px-3 py-2"
        >
          {Object.entries(QUESTION_TYPES).map(([type, label]) => (
            <option key={type} value={type}>
              {label}
            </option>
          ))}
        </select>
        <label htmlFor="wd-question-points" className="ms-auto flex items-center gap-2">
          pts:
          <input
            id="wd-question-points"
            type="number"
            min={0}
            value={draft.points}
            onChange={(e) => update({ points: Number(e.target.value) })}
            className="w-20 rounded border border-neutral-300 px-2 py-2"
          />
        </label>
      </div>
      <div className="p-3">
        <p className="mb-2 text-sm text-neutral-600">{INSTRUCTIONS[draft.type]}</p>
        <h4 className="mb-1 font-semibold">Question:</h4>
        <RichTextEditor
          id="wd-question-text"
          value={draft.question}
          onChange={(html) => update({ question: html })}
        />
        <h4 className="mb-2 font-semibold">Answers:</h4>
        {draft.type === "MULTIPLE_CHOICE" && (
          <MultipleChoiceEditor question={draft} update={update} />
        )}
        {draft.type === "TRUE_FALSE" && (
          <TrueFalseEditor question={draft} update={update} />
        )}
        {draft.type === "FILL_IN_BLANK" && (
          <FillInBlankEditor question={draft} update={update} />
        )}
        {error && <p className="text-red-700">{error}</p>}
        <div className="mt-4 flex gap-2">
          <button
            type="button"
            id="wd-question-cancel"
            onClick={onCancel}
            className="rounded border border-neutral-300 bg-neutral-100 px-3 py-1.5"
          >
            Cancel
          </button>
          <button
            type="button"
            id="wd-question-save"
            onClick={save}
            className="rounded bg-red-600 px-3 py-1.5 text-white"
          >
            Update Question
          </button>
        </div>
      </div>
    </div>
  );
}
