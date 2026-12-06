import QuestionCard from "./QuestionCard";
import { formatDate } from "./utils";
import type { Quiz, QuizAttempt } from "../../../store/quizzesStore";

export default function AttemptResults({
  quiz,
  attempt,
  showCorrectAnswers,
}: {
  quiz: Quiz;
  attempt: QuizAttempt;
  showCorrectAnswers: boolean;
}) {
  return (
    <div id="wd-attempt-results">
      <div className="mb-4 rounded border border-neutral-300 bg-neutral-50 p-4">
        <div id="wd-attempt-score" className="text-xl font-semibold">
          Score: {attempt.score} out of {attempt.totalPoints}
        </div>
        <div className="text-sm text-neutral-600">
          {attempt.attemptNumber ? `Attempt ${attempt.attemptNumber} · ` : ""}
          Submitted {formatDate(attempt.submittedAt)}
        </div>
      </div>
      {quiz.questions.map((question, index) => {
        const graded = attempt.answers.find(
          (answer) => answer.question === question._id,
        );
        return (
          <QuestionCard
            key={question._id}
            heading={`Question ${index + 1}`}
            question={question}
            answer={graded?.answer}
            graded={graded}
            showCorrectAnswer={showCorrectAnswers}
          />
        );
      })}
    </div>
  );
}
