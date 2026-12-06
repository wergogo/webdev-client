# Kambaz Quizzes: Design and User Guide

Junping Zhu, CS 5610 Web Development (section 09), Fall 2026


## Architecture

```mermaid
flowchart LR
  B["Browser<br/>Next.js + React<br/>(Vercel)"] -- "HTTPS + session cookie" --> S["Express API<br/>(Render)"]
  S -- Mongoose --> D[("MongoDB Atlas<br/>database: kambaz")]
```

- **Client** (`webdev-client`): Next.js App Router pages under `app/(kambaz)`. Each screen loads its data with Axios
  and keeps it in React state. The quiz list also uses a Zustand store, like the other Kambaz lists.
- **Server** (`webdev-server`): Express routes call DAO functions, which use Mongoose models. Sign-in uses
  `express-session`, so the server always knows the current user and role.
- **Database**: the existing collections plus two new ones, `quizzes` and `quizAttempts`.

## Data model

**Quiz** (`quizzes` collection)

- Course, title, and description (rich text HTML)
- Settings from the spec: quiz type, assignment group, shuffle answers, time limit, multiple attempts and how many,
  show correct answers, access code, one question at a time, webcam required, and lock questions after answering
- Due, available-from, and until dates, plus a `published` flag
- `questions`: an embedded array. Each question has a type, title, points, and question text (HTML), and one answer field per type:
  - `choices`, each with text and a `correct` flag (multiple choice)
  - `correctAnswer`, true or false (true/false)
  - `possibleAnswers` (fill in the blank)

**QuizAttempt** (`quizAttempts` collection)

- Quiz, user, attempt number, and submitted time
- Score and total points
- For each question: the student's answer, whether it was correct, and the points earned

Points are never stored on the quiz itself. They are always the sum of the question points, so they cannot get out of date.

## Codes

| Path | Functions|
| --- | --- |
| `app/(kambaz)/courses/[cid]/quizzes/page.tsx` | Quiz list (search, sort, publish, context menu) |
| `app/(kambaz)/courses/[cid]/quizzes/[qid]/page.tsx` | Quiz details (faculty summary or student start page) |
| `app/(kambaz)/courses/[cid]/quizzes/[qid]/edit/` | Quiz editor: Details tab, Questions tab, one editor per question type |
| `app/(kambaz)/courses/[cid]/quizzes/[qid]/preview/` and `take/` | Faculty preview and student attempt, both use `QuizTaker.tsx` |
| `app/(kambaz)/courses/[cid]/quizzes/client.ts` | Calls to the quizzes API |
| `app/(kambaz)/store/quizzesStore.ts` | Quiz types and the Zustand store |

## API

| Method | Path | Who | Function |
| --- | --- | --- | --- |
| GET | `/api/courses/:courseId/quizzes` | Anyone | Lists the course's quizzes. Faculty get all of them, everyone else only published ones. |
| POST | `/api/courses/:courseId/quizzes` | Faculty | Creates a quiz with default settings. |
| GET | `/api/quizzes/:quizId` | Anyone | One quiz with its questions. Unpublished quizzes are only returned to faculty. |
| PUT | `/api/quizzes/:quizId` | Faculty | Saves details, questions, or the published flag. |
| DELETE | `/api/quizzes/:quizId` | Faculty | Deletes the quiz and all of its attempts. |
| GET | `/api/quizzes/:quizId/attempts` | Signed-in users | My attempts for this quiz. |
| POST | `/api/quizzes/:quizId/attempts` | Signed-in users | Grades the answers 