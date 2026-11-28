"use client";

import { useEffect, useState } from "react";
import * as client from "../../(kambaz)/account/client";
import type { User } from "../../(kambaz)/account/AccountContext";
import PeopleDetails from "../../(kambaz)/courses/[cid]/people/Details";

export default function Lab6Users() {
  const [users, setUsers] = useState<User[]>([]);
  const [role, setRole] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [showUserId, setShowUserId] = useState<string | null>(null);

  const fetchUsers = async () => {
    try {
      setUsers(await client.findAllUsers());
      setError("");
    } catch {
      setError("Unable to load users. Is the Node server running?");
    }
  };

  useEffect(() => {
    const load = async () => {
      try {
        setUsers(await client.findAllUsers());
      } catch {
        setError("Unable to load users. Is the Node server running?");
      }
    };
    load();
  }, []);

  const filterUsersByRole = async (role: string) => {
    setRole(role);
    if (role) {
      setUsers(await client.findUsersByRole(role));
    } else {
      fetchUsers();
    }
  };

  const filterUsersByName = async (name: string) => {
    setName(name);
    if (name) {
      setUsers(await client.findUsersByPartialName(name));
    } else {
      fetchUsers();
    }
  };

  const createUser = async () => {
    const user = await client.createUser({
      firstName: "New",
      lastName: `User ${users.length + 1}`,
      username: `newuser${Date.now()}`,
      password: "password123",
      email: `email${users.length + 1}@neu.edu`,
      section: "S101",
      role: "STUDENT",
    });
    setUsers([...users, user]);
  };

  return (
    <div id="wd-lab6-users">
      <h3>Users</h3>
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <button
          type="button"
          id="wd-add-people"
          className="rounded bg-red-600 px-3 py-1.5 text-sm text-white"
          onClick={createUser}
        >
          + Users
        </button>
        <input
          className="rounded border border-neutral-300 px-2 py-1"
          placeholder="Search people"
          value={name}
          onChange={(e) => filterUsersByName(e.target.value)}
        />
        <select
          className="rounded border border-neutral-300 px-2 py-1"
          value={role}
          onChange={(e) => filterUsersByRole(e.target.value)}
        >
          <option value="">All Roles</option>
          <option value="STUDENT">Students</option>
          <option value="TA">Assistants</option>
          <option value="FACULTY">Faculty</option>
          <option value="ADMIN">Administrators</option>
        </select>
      </div>
      {error && <p className="text-red-700">{error}</p>}
      <div className="max-w-2xl overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-neutral-300">
              <th className="p-2">Name</th>
              <th className="p-2">Role</th>
              <th className="p-2">Email</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user._id} className="odd:bg-neutral-50">
                <td className="p-2">
                  <button
                    type="button"
                    className="cursor-pointer border-0 bg-transparent p-0 text-left text-red-700 hover:underline"
                    onClick={() => setShowUserId(user._id)}
                  >
                    <span>{user.firstName}</span> <span>{user.lastName}</span>
                  </button>
                </td>
                <td className="p-2">{user.role}</td>
                <td className="p-2">{user.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {showUserId && (
        <PeopleDetails
          uid={showUserId}
          onClose={() => {
            setShowUserId(null);
            fetchUsers();
          }}
        />
      )}
      <hr />
    </div>
  );
}
