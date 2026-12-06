import { useState, type ReactNode } from "react";
import { FaBan, FaCheckCircle, FaPencilAlt, FaTrash } from "react-icons/fa";
import { IoEllipsisVertical } from "react-icons/io5";
import type { QuizSort } from "./utils";
import type { Course } from "../../../store/coursesStore";

function MenuItem({
  onClick,
  children,
}: {
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center gap-2 border-0 bg-transparent px-3 py-1.5 text-left text-sm hover:bg-neutral-100"
    >
      {children}
    </button>
  );
}

export default function QuizContextMenu({
  published,
  courses,
  onEdit,
  onDelete,
  onTogglePublish,
  onSort,
  onCopy,
}: {
  published: boolean;
  courses: Course[];
  onEdit: () => void;
  onDelete: () => void;
  onTogglePublish: () => void;
  onSort: (sortBy: QuizSort) => void;
  onCopy: (courseId: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [copyTo, setCopyTo] = useState("");

  const close = () => {
    setOpen(false);
    setConfirmingDelete(false);
    setCopyTo("");
  };

  const run = (action: () => void) => {
    action();
    close();
  };

  return (
    <div className="relative">
      <button
        type="button"
        aria-label="Quiz menu"
        onClick={() => setOpen(!open)}
        className="wd-quiz-menu-button rounded border-0 bg-transparent p-1 text-xl"
      >
        <IoEllipsisVertical />
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={close} />
          <div className="wd-quiz-menu absolute right-0 z-20 mt-1 w-60 rounded border border-neutral-300 bg-white py-1 shadow-lg">
            <MenuItem onClick={() => run(onEdit)}>
              <FaPencilAlt /> Edit
            </MenuItem>
            {confirmingDelete ? (
              <div className="flex items-center gap-2 px-3 py-1.5 text-sm">
                Delete this quiz?
                <button
                  type="button"
                  onClick={() => run(onDelete)}
                  className="wd-confirm-delete rounded bg-red-600 px-2 py-0.5 text-white"
                >
                  Yes
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmingDelete(false)}
                  className="rounded border border-neutral-300 px-2 py-0.5"
                >
                  No
                </button>
              </div>
            ) : (
              <MenuItem onClick={() => setConfirmingDelete(true)}>
                <FaTrash /> Delete
              </MenuItem>
            )}
            <MenuItem onClick={() => run(onTogglePublish)}>
              {published ? <FaBan /> : <FaCheckCircle />}
              {published ? "Unpublish" : "Publish"}
            </MenuItem>
            <div className="mt-1 border-t border-neutral-200 px-3 pt-2 text-xs text-neutral-500 uppercase">
              Sort by
            </div>
            <MenuItem onClick={() => run(() => onSort("title"))}>Name</MenuItem>
            <MenuItem onClick={() => run(() => onSort("dueDate"))}>Due date</MenuItem>
            <MenuItem onClick={() => run(() => onSort("availableDate"))}>
              Available date
            </MenuItem>
            <div className="mt-1 border-t border-neutral-200 px-3 py-2 text-sm">
              <label htmlFor="wd-copy-quiz-course" className="mb-1 block">
                Copy to course
              </label>
              <div className="flex gap-1">
                <select
                  id="wd-copy-quiz-course"
                  value={copyTo}
                  onChange={(e) => setCopyTo(e.target.value)}
                  className="min-w-0 flex-1 rounded border border-neutral-300 bg-white px-1 py-0.5"
                >
                  <option value="">Choose a course</option>
                  {courses.map((course) => (
                    <option key={course._id} value={course._id}>
                      {course.name}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  disabled={!copyTo}
                  onClick={() => run(() => onCopy(copyTo))}
                  className="rounded border border-neutral-300 px-2 py-0.5 disabled:opacity-50"
                >
                  Copy
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
