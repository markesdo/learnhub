"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { createResource, type FormState } from "./actions";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex items-center rounded-lg bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 font-medium disabled:opacity-50"
    >
      {pending ? "Submitting…" : "Submit"}
    </button>
  );
}

export default function SubmitForm() {
  const [state, formAction] = useActionState<FormState, FormData>(createResource, {});

  const fieldError = (name: string) =>
    state?.errors?.[name]?.[0] as string | undefined;

  return (
    <form action={formAction} className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 space-y-6">
      {state?.errors?._form && (
        <div className="p-3 rounded-md border border-red-300 text-red-700 dark:border-red-700 dark:text-red-300">
          {state.errors._form[0]}
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Title
        </label>
        <input
          name="title"
          required
          minLength={3}
          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Clear, descriptive title"
        />
        {fieldError("title") && (
          <p className="mt-1 text-sm text-red-600">{fieldError("title")}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          URL
        </label>
        <input
          name="url"
          type="url"
          required
          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="https://example.com/resource"
        />
        {fieldError("url") && (
          <p className="mt-1 text-sm text-red-600">{fieldError("url")}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Type
        </label>
        <select
          name="type"
          required
          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="video">Video</option>
          <option value="article">Article</option>
          <option value="pdf">PDF</option>
        </select>
        {fieldError("type") && (
          <p className="mt-1 text-sm text-red-600">{fieldError("type")}</p>
        )}
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Description (optional)
          </label>
          <span className="text-xs text-gray-500 dark:text-gray-400">Max 500 chars</span>
        </div>
        <textarea
          name="description"
          rows={4}
          maxLength={500}
          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="What is this resource about? Why is it useful?"
        />
        {fieldError("description") && (
          <p className="mt-1 text-sm text-red-600">{fieldError("description")}</p>
        )}
      </div>

      <div className="flex items-center gap-3">
        <SubmitButton />
        <a
          href="/dashboard"
          className="inline-flex items-center rounded-lg border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 px-4 py-2"
        >
          Cancel
        </a>
      </div>
    </form>
  );
}


