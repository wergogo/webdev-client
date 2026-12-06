"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import {
  emptyUser,
  useAccountContext,
  type User,
} from "../../../../account/AccountContext";
import * as client from "../../../client";
import PeopleTable from "../Table";

export default function People() {
  const { cid } = useParams();
  const courseId = String(cid);
  const [users, setUsers] = useState<User[]>([]);
  const { currentUser } = useAccountContext();
  const canEdit = currentUser?.role !== "STUDENT";
  const [person, setPerson] = useState<User>(emptyUser);

  const fetchUsers = async () => {
    setUsers(await client.findUsersForCourse(courseId));
  };

  useEffect(() => {
    const load = async () => {
      setUsers(await client.findUsersForCourse(courseId));
    };
    load();
  }, [courseId]);

  const addPerson = async () => {
    const first = person.firstName.trim();
    const last = person.lastName.trim();
    if (first === "" && last === "") return;
    const username = `${first}${last}`.toLowerCase().replace(/\s+/g, "");
    await client.createUserForCourse(courseId, {
      ...person,
      username: `${username}${Date.now()}`,
      password: "password123",
    });
    setPerson(emptyUser);
    fetchUsers();
  };

  const removePerson = async (userId: string) => {
    await client.unenrollFromCourse(userId, courseId);
    fetchUsers();
  };

  return (
    <div id="wd-people">
      {canEdit && (
        <div id="wd-people-form" className="mb-3 flex flex-wrap items-center gap-2">
          <input
            id="wd-person-first-name"
            placeholder="First name"
            className="rounded border border-neutral-300 px-2 py-1 text-sm"
            value={person.firstName}
            onChange={(e) => setPerson({ ...person, firstName: e.target.value })}
          />
          <input
            id="wd-person-last-name"
            placeholder="Last name"
            className="rounded border border-neutral-300 px-2 py-1 text-sm"
            value={person.lastName}
            onChange={(e) => setPerson({ ...person, lastName: e.target.value })}
          />
          <input
            id="wd-person-login-id"
            placeholder="Login ID"
            className="rounded border border-neutral-300 px-2 py-1 text-sm"
            value={person.loginId}
            onChange={(e) => setPerson({ ...person, loginId: e.target.value })}
          />
          <select
            id="wd-person-role"
            className="rounded border border-neutral-300 bg-white px-2 py-1 text-sm"
            value={person.role}
            onChange={(e) => setPerson({ ...person, role: e.target.value })}
          >
            <option value="STUDENT">Student</option>
            <option value="TA">TA</option>
            <option value="FACULTY">Faculty</option>
          </select>
          <button
            type="button"
            id="wd-add-person-click"
            className="rounded bg-green-600 px-3 py-1 text-sm font-medium text-white"
            onClick={addPerson}
          >
            Add
          </button>
        </div>
      )}
      <PeopleTable
        users={users}
        fetchUsers={fetchUsers}
        canEdit={canEdit}
        onRemove={canEdit ? removePerson : undefined}
      />
    </div>
  );
}
