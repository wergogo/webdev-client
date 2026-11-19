"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { FaUserCircle } from "react-icons/fa";
import {
  emptyUser,
  useAccountContext,
  type User,
} from "../../../../account/AccountContext";
import * as accountClient from "../../../../account/client";
import * as coursesClient from "../../../client";
import { useUsersStore } from "../../../../store/usersStore";

export default function PeopleTable() {
  const { cid } = useParams();
  const courseId = String(cid);
  const users = useUsersStore((state) => state.users);
  const setUsers = useUsersStore((state) => state.setUsers);
  const addUser = useUsersStore((state) => state.addUser);
  const updateUser = useUsersStore((state) => state.updateUser);
  const removeUser = useUsersStore((state) => state.removeUser);
  const { currentUser } = useAccountContext();
  const canEdit = currentUser?.role !== "STUDENT";
  const [person, setPerson] = useState<User>(emptyUser);

  useEffect(() => {
    const load = async () => {
      setUsers(await accountClient.findUsersForCourse(courseId));
    };
    load();
  }, [courseId, setUsers]);

  const addPerson = async () => {
    if (person.firstName.trim() === "" && person.lastName.trim() === "") return;
    const created = await accountClient.createUserForCourse(courseId, person);
    addUser(created);
    setPerson(emptyUser);
  };

  const updatePerson = async () => {
    if (!person._id) return;
    const saved = await accountClient.updateUser(person);
    updateUser(saved);
    setPerson(emptyUser);
  };

  const removePerson = async (userId: string) => {
    await coursesClient.unenrollFromCourse(userId, courseId);
    removeUser(userId);
  };

  return (
    <div id="wd-people-table" className="overflow-x-auto">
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
          <button
            type="button"
            id="wd-update-person-click"
            className="rounded bg-yellow-400 px-3 py-1 text-sm font-medium"
            onClick={updatePerson}
          >
            Update
          </button>
        </div>
      )}
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-neutral-300">
            <th className="p-2">Name</th>
            <th className="p-2">Login ID</th>
            <th className="p-2">Section</th>
            <th className="p-2">Role</th>
            <th className="p-2">Last Activity</th>
            <th className="p-2">Total Activity</th>
            {canEdit && <th className="p-2">Actions</th>}
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user._id} className="odd:bg-neutral-50">
              <td className="wd-full-name p-2 text-nowrap">
                <FaUserCircle className="me-2 inline text-4xl text-neutral-500" />
                <span className="wd-first-name">{user.firstName}</span>{" "}
                <span className="wd-last-name">{user.lastName}</span>
              </td>
              <td className="wd-login-id p-2">{user.loginId}</td>
              <td className="wd-section p-2">{user.section}</td>
              <td className="wd-role p-2">{user.role}</td>
              <td className="wd-last-activity p-2">{user.lastActivity}</td>
              <td className="wd-total-activity p-2">{user.totalActivity}</td>
              {canEdit && (
                <td className="p-2 text-nowrap">
                  <button
                    type="button"
                    className="wd-edit-person-click me-2 rounded bg-yellow-400 px-2 py-0.5 text-xs"
                    onClick={() => setPerson(user)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="wd-remove-person-click rounded bg-red-600 px-2 py-0.5 text-xs text-white"
                    onClick={() => removePerson(user._id)}
                  >
                    Remove
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
