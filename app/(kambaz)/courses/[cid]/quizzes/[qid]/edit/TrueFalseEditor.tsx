import type { Question } from "../../../../../store/quizzesStore";

export default function TrueFalseEditor({
  question,
  update,
}: {
  question: Question;
  update: (changes: Partial<Question>) => void;
}) {
  return (
    <div id="wd-true-false-editor">
      {[true, false].map((value) => (
        <label key={String(value)} className="mb-2 flex items-center gap-2">
          <input
            type="radio"
            name={`true-false-${question._id}`}
            checked={question.correctAnswer === value}
            onChange={() => update({ correctAnswer: value })}
          />
          <span
            className={
              question.correctAnswer === value ? "font-semibold text-green-700" : ""
            }
          >
            {value ? "True" : "False"}
          </span>
        </label>
      ))}
    </div>
  );
}
