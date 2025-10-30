"use client";

import { useState } from "react";

export default function DeleteButton({ id, title }: { id: string; title: string }) {
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    if (!confirm(`Delete “${title}”? This cannot be undone.`)) return;
    setLoading(true);
    const form = new FormData();
    form.append("id", id);
    await fetch("/dashboard/delete", { method: "POST", body: form });
    // server redirects back to /dashboard
    setLoading(false);
  };

  return (
    <button
      onClick={handleDelete}
      disabled={loading}
      className="inline-flex items-center gap-2 px-3 py-1.5 text-sm rounded-md border border-red-300 text-red-700 hover:bg-red-50 dark:border-red-700 dark:text-red-300 dark:hover:bg-red-900/20 disabled:opacity-50"
      aria-label={`Delete ${title}`}
    >
      {loading ? "Deleting…" : "Delete"}
    </button>
  );
}


