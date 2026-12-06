import { FaPlus, FaTrash } from "react-icons/fa";
import { newId } from "../../utils";
import type { Choice, Question } from "../../../../../store/quizzesStore";

export default function MultipleChoiceEditor({
  question,
  update,
}: {
  question: Question;
  update: (changes: Partial<Question>) => void;
}) {
  const setChoices = (choices: Choice[]) => update({ choices });

  const changeText = (choiceId: string, text: string) =>
    setChoices(
      question.choices.map((choice) =>
        choice._id === choiceId ? { ...choice, text } : choice,
      ),
    );

  const markCorrect = (choiceId: string) =>
    setChoices(
      question.choices.map((choice) => ({
        ...choice,
        correct: choice._id === choiceId,
      })),
    );

  const removeChoice = (choiceId: string) =>
    setChoices(question.choices.filter((choice) => choice._id !== choiceId));

  const addChoice = () =>
    setChoices([...question.choices, { _id: newId(), text: "", correct: false }]);

  return (
    <div id="wd-multiple-choice-editor">
      {question.choices.map((choice) => (
        <div key={choice._id} className="wd-choice mb-2 flex items-start gap-2">
          <input
            type="radio"
            name={`correct-${question._id}`}
            checked={choice.correct}
            onChange={() => markCorrect(choice._id)}
            title="Mark as the correct answer"
            className="mt-2"
          />
          <span
            className={`w-36 shrink-0 pt-1 ${
              choice.correct ? "font-semibold text-green-700" : ""
            }`}
          >
            {choice.correct ? "Correct Answer" : "Possible Answer"}
          </span>
          <textarea
            rows={2}
            value={choice.text}
            onChange={(e) => changeText(choice._id, e.target.value)}
            className="flex-1 rounded border border-neutral-300 px-3 py-1.5"
          />
          <FaTrash
            className="mt-2 shrink-0 cursor-pointer text-red-600"
            title="Remove answer"
            onClick={() => removeChoice(choice._id)}
          />
        </div>
      ))}
      <button
        type="button"
        id="wd-add-choice"
        onClick={addChoice}
        className="inline-flex items-center gap-1 border-0 bg-transparent text-red-600"
      >
        <FaPlus /> Add Another Answer
      </button>
    </div>
  );
}
