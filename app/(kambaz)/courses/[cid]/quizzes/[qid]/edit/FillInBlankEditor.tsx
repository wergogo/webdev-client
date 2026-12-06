import { FaPlus, FaTrash } from "react-icons/fa";
import type { Question } from "../../../../../store/quizzesStore";

export default function FillInBlankEditor({
  question,
  update,
}: {
  question: Question;
  update: (changes: Partial<Question>) => void;
}) {
  const setAnswers = (possibleAnswers: string[]) => update({ possibleAnswers });

  const changeAnswer = (index: number, text: string) =>
    setAnswers(
      question.possibleAnswers.map((answer, i) => (i === index ? text : answer)),
    );

  const removeAnswer = (index: number) =>
    setAnswers(question.possibleAnswers.filter((_, i) => i !== index));

  return (
    <div id="wd-fill-in-blank-editor">
      {question.possibleAnswers.map((answer, index) => (
        <div key={index} className="wd-possible-answer mb-2 flex items-center gap-2">
          <span className="w-36 shrink-0">Possible Answer:</span>
          <input
            value={answer}
            onChange={(e) => changeAnswer(index, e.target.value)}
            className="flex-1 rounded border border-neutral-300 px-3 py-1.5"
          />
          <FaTrash
            className="shrink-0 cursor-pointer text-red-600"
            title="Remove answer"
            onClick={() => removeAnswer(index)}
          />
        </div>
      ))}
      <button
        type="button"
        id="wd-add-possible-answer"
        onClick={() => setAnswers([...question.possibleAnswers, ""])}
        className="inline-flex items-center gap-1 border-0 bg-transparent text-red-600"
      >
        <FaPlus /> Add Another Answer
      </button>
      <p className="mt-2 mb-0 text-sm text-neutral-600">
        Answers are compared without case, so &quot;Four&quot; matches &quot;four&quot;.
      </p>
    </div>
  );
}
