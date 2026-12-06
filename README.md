# Kambaz Quizzes (client)

Kambaz is a Canvas-style learning management system built during CS 5610 Web Development (Fall 2026).
This final project adds **Quizzes**. Faculty create, edit, preview, publish, and delete quizzes.
Students take them, get graded right away, and can review their last attempt.

- Team: Junping Zhu (CS 5610, section 09)
- Server repository: https://github.com/wergogo/webdev-server


Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Zustand, Axios, and react-quill-new for the rich text editors.
The API is Node.js, Express, and MongoDB.

## Run locally

1. Start the server first. It listens on http://localhost:4000.
2. Create `.env.development` in this folder:

   ```
   NEXT_PUBLIC_HTTP_SERVER=http://localhost:4000
   ```

3. Install and start:

   ```bash
   npm install
   npm run dev
   ```

4. Open http://localhost:3000 and sign in.

## Test accounts (seed data)

| Role    | Username            | Password   |
| ------- | ------------------- | ---------- |
| Faculty | `nick_fury_faculty` | `fury123`  |
| Student | `iron_man`          | `stark123` |
| Admin   | `nick_fury`         | `fury123`  |



