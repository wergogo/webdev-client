"use client";

import { useEffect, useState } from "react";
import { FaCheck, FaUserCircle } from "react-icons/fa";
import { FaPencil } from "react-icons/fa6";
import { IoCloseSharp } from "react-icons/io5";
import * as client from "../../../account/client";
import { emptyUser, type User } from "../../../account/AccountContext";

export default function PeopleDetails({
  uid,
  canEdit = true,
  onClose,
}: {
  uid: string | null;
  canEdit?: boolean;
  onClose: () => void;
}) {
  const [user, setUser] = useState<User>(emptyUser);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("STUDENT");
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    if (!uid) return;
    const fetchUser = async () => {
      const found = await client.findUserById(uid);
      setUser(found);
      setName(`${found.firstName ?? ""} ${found.lastName ?? ""}`.trim());
      setEmail(found.email ?? "");
      setRole(found.role ?? "STUDENT");
    };
    fetchUser();
  }, [uid]);

  const saveUser = async () => {
    const [firstName = "", ...rest] = name.trim().split(" ");
    const lastName = rest.join(" ");
    const updatedUser = { ...user, firstName, lastName, email, role };
    await client.updateUser(updatedUser);
    setUser(updatedUser);
    setEditing(false);
    onClose();
  };

  const deleteUser = async (userId: string) => {
    await client.deleteUser(userId);
    onClose();
  };

  if (!uid) return null;
  return (
    <div className="wd-people-details fixed top-0 end-0 bottom-0 z-20 w-full max-w-sm overflow-y-auto bg-white p-4 shadow-lg">
      <button
        type="button"
        onClick={onClose}
        className="wd-close-details absolute end-2 top-2 cursor-pointer border-0 bg-transparent"
      >
        <IoCloseSharp className="text-3xl" />
      </button>
      <div className="mt-2 text-center">
        <FaUserCircle className="me-2 inline text-8xl text-neutral-500" />
      </div>
      <hr />
      <div className="flex items-center gap-2 text-lg text-red-700">
        {canEdit && !editing && (
          <FaPencil
            onClick={() => setEditing(true)}
            className="wd-edit cursor-pointer text-base"
          />
        )}
        {editing && (
          <FaCheck
            onClick={saveUser}
            className="wd-save cursor-pointer text-base"
          />
        )}
        {!editing && (
          <span
            className="wd-name cursor-pointer"
            onClick={() => setEditing(canEdit)}
          >
            {user.firstName} {user.lastName}
          </span>
        )}
        {editing && (
          <input
            className="wd-edit-name w-full rounded border border-neutral-300 px-2 py-1 text-base text-black"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") saveUser();
            }}
          />
        )}
      </div>
      <b>Roles:</b>{" "}
      {editing ? (
        <select
          className="wd-edit-role mb-1 rounded border border-neutral-300 px-2 py-1"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="STUDENT">Students</option>
          <option value="TA">Assistants</option>
          <option value="FACULTY">Faculty</option>
          <option value="ADMIN">Administrators</option>
        </select>
      ) : (
        <span className="wd-roles">{user.role}</span>
      )}
      <br />
      <b>Email:</b>{" "}
      {editing ? (
        <input
          type="email"
          className="wd-edit-email mb-1 rounded border border-neutral-300 px-2 py-1"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") saveUser();
          }}
        />
      ) : (
        <span className="wd-email">{user.email}</span>
      )}
      <br />
      <b>Login ID:</b> <span className="wd-login-id">{user.loginId}</span>
      <br />
      <b>Section:</b> <span className="wd-section">{user.section}</span>
      <br />
      <b>Total Activity:</b>{" "}
      <span className="wd-total-activity">{user.totalActivity}</span>
      <hr />
      {canEdit && (
        <button
          type="button"
          onClick={() => deleteUser(uid)}
          className="wd-delete float-end rounded bg-red-600 px-3 py-1 text-sm text-white"
        >
          Delete
        </button>
      )}
      <button
        type="button"
        onClick={onClose}
        className="wd-cancel float-end me-2 rounded bg-neutral-200 px-3 py-1 text-sm"
      >
        Cancel
      </button>
    </div>
  );
}
