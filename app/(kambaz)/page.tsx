import Link from "next/link";

const CLIENT_REPO = "https://github.com/wergogo/webdev-client/tree/project";
const SERVER_REPO = "https://github.com/wergogo/webdev-server/tree/project";

export default function Landing() {
  return (
    <div id="wd-landing" className="max-w-2xl">
      <h1 className="mb-1 text-3xl font-semibold">Kambaz Quizzes</h1>
      <p className="mb-4 text-neutral-600">
        CS 5610 Web Development final project, Fall 2026
      </p>
      <h2 className="mb-2 text-xl font-semibold">Team</h2>
      <ul id="wd-team" className="mb-4">
        <li>Junping Zhu, CS 5610 section 09</li>
      </ul>
      <h2 className="mb-2 text-xl font-semibold">Links</h2>
      <ul id="wd-landing-links" className="mb-6">
        <li>
          <a href={CLIENT_REPO}>Client repository (Next.js)</a>
        </li>
        <li>
          <a href={SERVER_REPO}>Server repository (Node.js, Express, MongoDB)</a>
        </li>
        <li>
          <a href={`${CLIENT_REPO}/blob/project/DESIGN.md`}>
            Design and user document
          </a>
        </li>
        <li>
          <a href={process.env.NEXT_PUBLIC_HTTP_SERVER}>Server API</a>
        </li>
        <li>
          <Link href="/labs">Labs</Link>
        </li>
      </ul>
      <Link
        id="wd-landing-signin"
        href="/account/signin"
        className="me-2 rounded bg-red-600 px-4 py-2 text-white no-underline"
      >
        Sign in to Kambaz
      </Link>
      <Link
        id="wd-landing-dashboard"
        href="/dashboard"
        className="rounded border border-neutral-300 px-4 py-2 text-neutral-900 no-underline"
      >
        Dashboard
      </Link>
    </div>
  );
}
