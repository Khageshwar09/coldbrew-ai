"use client";

import { useEffect, useRef, useState } from "react";
import { auth, db } from "@/lib/firebase/config";
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
} from "firebase/firestore";

type Email = {
  id: string;
  prospectName: string;
  company: string;
  jobTitle: string;
  generatedEmail: string;
};

export default function HistoryList() {
  const [emails, setEmails] = useState<Email[]>([]);
  const [selectedEmail, setSelectedEmail] = useState<Email | null>(null);
  const [loading, setLoading] = useState(true);

  const [selectionMode, setSelectionMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    fetchEmails();
  }, []);

  async function fetchEmails() {
    try {
      const user = auth.currentUser;

      if (!user) {
        setLoading(false);
        return;
      }

      const snapshot = await getDocs(
        collection(db, "users", user.uid, "emails")
      );

      const list = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...(doc.data() as Omit<Email, "id">),
      }));

      setEmails(list);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function copyEmail(text: string) {
    await navigator.clipboard.writeText(text);
    alert("Email copied!");
  }

  function toggleSelection(id: string) {
    setSelectedIds((prev) =>
      prev.includes(id)
        ? prev.filter((x) => x !== id)
        : [...prev, id]
    );
  }

  function startSelection(id: string) {
    if (!selectionMode) {
      setSelectionMode(true);
      setSelectedIds([id]);
    }
  }

  function cancelSelection() {
    setSelectionMode(false);
    setSelectedIds([]);
  }

  function startLongPress(id: string) {
    timerRef.current = setTimeout(() => {
      startSelection(id);
    }, 500);
  }

  function cancelLongPress() {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
  }

  async function deleteEmail(id: string) {
    const user = auth.currentUser;

    if (!user) return;

    if (!confirm("Delete this email?")) return;

    try {
      await deleteDoc(
        doc(db, "users", user.uid, "emails", id)
      );

      setEmails((prev) =>
        prev.filter((email) => email.id !== id)
      );

      if (selectedEmail?.id === id) {
        setSelectedEmail(null);
      }

      alert("Email deleted!");
    } catch (err) {
      console.error(err);
      alert("Failed to delete email.");
    }
  }

  async function deleteSelected() {
    const user = auth.currentUser;

    if (!user) return;

    if (selectedIds.length === 0) return;

    if (
      !confirm(
        `Delete ${selectedIds.length} selected emails?`
      )
    ) {
      return;
    }

    try {
      await Promise.all(
        selectedIds.map((id) =>
          deleteDoc(
            doc(db, "users", user.uid, "emails", id)
          )
        )
      );

      setEmails((prev) =>
        prev.filter((email) => !selectedIds.includes(email.id))
      );

      setSelectedIds([]);
      setSelectionMode(false);
      setSelectedEmail(null);

      alert("Selected emails deleted!");
    } catch (err) {
      console.error(err);
      alert("Failed to delete selected emails.");
    }
  }
  if (loading) {
    return (
      <div className="rounded-xl bg-white p-8 shadow">
        Loading history...
      </div>
    );
  }

  if (emails.length === 0) {
    return (
      <div className="rounded-xl bg-white p-8 shadow">
        No generated emails found.
      </div>
    );
  }

  return (
    <>
      {selectionMode && (
        <div className="mb-4 flex items-center justify-between rounded-2xl bg-slate-900 p-4 text-white">
          <span className="font-semibold">
            {selectedIds.length} Selected
          </span>

          <div className="flex gap-2">
            <button
              onClick={() =>
                setSelectedIds(emails.map((e) => e.id))
              }
              className="rounded-lg bg-blue-600 px-4 py-2"
            >
              Select All
            </button>

            <button
              onClick={deleteSelected}
              className="rounded-lg bg-red-600 px-4 py-2"
            >
              Delete
            </button>

            <button
              onClick={cancelSelection}
              className="rounded-lg bg-slate-700 px-4 py-2"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {emails.map((email) => {
          const selected = selectedIds.includes(email.id);

          return (
            <div
              key={email.id}
              onMouseDown={() => startLongPress(email.id)}
              onMouseUp={cancelLongPress}
              onMouseLeave={cancelLongPress}
              onTouchStart={() => startLongPress(email.id)}
              onTouchEnd={cancelLongPress}
              onClick={() => {
                if (selectionMode) {
                  toggleSelection(email.id);
                }
              }}
              className={`rounded-2xl border p-5 shadow-sm transition cursor-pointer ${
                selected
                  ? "border-blue-600 bg-blue-50"
                  : "border-slate-200 bg-white hover:shadow-lg"
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  {selectionMode && (
                    <input
                      type="checkbox"
                      checked={selected}
                      readOnly
                      className="mb-3 h-5 w-5"
                    />
                  )}

                  <h2 className="text-lg font-bold">
                    {email.prospectName}
                  </h2>

                  <p className="text-sm text-slate-500">
                    {email.company}
                  </p>

                  <p className="text-sm text-slate-400">
                    {email.jobTitle}
                  </p>

                  <p className="mt-3 line-clamp-2 text-sm text-slate-600">
                    {email.generatedEmail}
                  </p>
                </div>

                {!selectionMode && (
                  <div className="ml-6 flex flex-col gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedEmail(email);
                      }}
                      className="rounded-lg bg-blue-600 px-4 py-2 text-white"
                    >
                      View
                    </button>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        copyEmail(email.generatedEmail);
                      }}
                      className="rounded-lg border px-4 py-2"
                    >
                      Copy
                    </button>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteEmail(email.id);
                      }}
                      className="rounded-lg bg-red-600 px-4 py-2 text-white"
                    >
                      Delete
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
      {selectedEmail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-6">
          <div className="max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-3xl bg-white p-8 shadow-2xl">

            <div className="mb-6 flex items-center justify-between border-b pb-4">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">
                  {selectedEmail.prospectName}
                </h2>

                <p className="mt-1 text-slate-500">
                  {selectedEmail.company} • {selectedEmail.jobTitle}
                </p>
              </div>

              <button
                onClick={() => setSelectedEmail(null)}
                className="rounded-xl bg-slate-900 px-5 py-2 font-semibold text-white hover:bg-slate-700"
              >
                ✕ Close
              </button>
            </div>

            <div className="rounded-2xl border bg-slate-50 p-6 whitespace-pre-wrap leading-7 text-slate-700">
              {selectedEmail.generatedEmail}
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => copyEmail(selectedEmail.generatedEmail)}
                className="rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
              >
                📋 Copy Email
              </button>

              <button
                onClick={() => deleteEmail(selectedEmail.id)}
                className="rounded-xl bg-red-600 px-5 py-3 font-semibold text-white hover:bg-red-700"
              >
                🗑 Delete Email
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
}