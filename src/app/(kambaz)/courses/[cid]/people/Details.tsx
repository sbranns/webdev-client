"use client";

import { useEffect, useState } from "react";
import { FaCheck, FaUserCircle } from "react-icons/fa";
import { FaPencil } from "react-icons/fa6";
import { IoCloseSharp } from "react-icons/io5";
import * as client from "../../../account/client";
import type { User } from "../../../account/users/page";

export default function PeopleDetails({
  uid,
  onClose,
}: {
  uid: string | null;
  onClose: () => void;
}) {
  const [user, setUser] = useState<Partial<User>>({});
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    if (!uid) return;

    const loadUser = async () => {
      const next = await client.findUserById(uid);

      setUser(next ?? {});
      setName(`${next?.firstName ?? ""} ${next?.lastName ?? ""}`.trim());
      setEmail(next?.email ?? "");
      setRole(next?.role ?? "");
    };

    void loadUser();
  }, [uid]);

  if (!uid) return null;

  const saveUser = async () => {
    const [firstName, ...lastNames] = name.trim().split(" ");
    const lastName = lastNames.join(" ");

    const updatedUser = {
      ...user,
      _id: uid,
      firstName,
      lastName,
      email,
      role,
    };

    await client.updateUser(updatedUser);
    setUser(updatedUser);
    setEditing(false);
    onClose();
  };

  const deleteUser = async () => {
    await client.deleteUser(uid);
    onClose();
  };

  return (
    <div className="wd-people-details fixed top-0 end-0 bottom-0 z-20 w-full max-w-sm bg-white p-4 shadow">
      <button
        onClick={onClose}
        type="button"
        className="wd-close-details absolute end-2 top-2"
      >
        <IoCloseSharp className="text-3xl" />
      </button>

      <div className="mt-2 text-center">
        <FaUserCircle className="me-2 text-4xl text-neutral-500" />
      </div>

      <hr />

      <div className="text-lg text-red-700">
        {!editing && (
          <FaPencil
            onClick={() => setEditing(true)}
            className="wd-edit float-end mt-2 cursor-pointer text-base"
          />
        )}

        {editing && (
          <FaCheck
            onClick={() => void saveUser()}
            className="wd-save float-end me-2 mt-2 cursor-pointer text-base"
          />
        )}

        {!editing && (
          <div onClick={() => setEditing(true)} className="wd-name">
            {user.firstName} {user.lastName}
          </div>
        )}

        {editing && (
          <input
            onChange={(e) => setName(e.target.value)}
            value={name}
            className="wd-edit-name w-full rounded border border-neutral-300 px-2 py-1"
            onKeyDown={(e) => {
              if (e.key === "Enter") void saveUser();
            }}
          />
        )}
      </div>

      <div className="mt-3">
        <b>Email:</b>
        {editing ? (
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="wd-edit-email w-full rounded border border-neutral-300 px-2 py-1"
          />
        ) : (
          <span className="wd-email"> {user.email}</span>
        )}
      </div>

      <div className="mt-2">
        <b>Role:</b>
        {editing ? (
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="wd-edit-role w-full rounded border border-neutral-300 px-2 py-1"
          >
            <option value="STUDENT">STUDENT</option>
            <option value="TA">TA</option>
            <option value="FACULTY">FACULTY</option>
            <option value="ADMIN">ADMIN</option>
          </select>
        ) : (
          <span className="wd-roles"> {user.role}</span>
        )}
      </div>

      <div className="mt-2">
        <b>Login ID:</b> <span className="wd-login-id">{user.loginId}</span>
        <br />
        <b>Section:</b> <span className="wd-section">{user.section}</span>
        <br />
        <b>Total Activity:</b>{" "}
        <span className="wd-total-activity">{user.totalActivity}</span>
      </div>

      <hr className="my-3" />

      <button
        onClick={deleteUser}
        type="button"
        className="wd-delete float-end rounded bg-red-600 px-3 py-1 text-sm text-white"
      >
        Delete
      </button>

      <button
        onClick={onClose}
        type="button"
        className="wd-cancel float-end me-2 rounded bg-neutral-200 px-3 py-1 text-sm"
      >
        Cancel
      </button>
    </div>
  );
}
