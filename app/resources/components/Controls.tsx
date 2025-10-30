"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

const TYPES = [
  { value: "", label: "All types" },
  { value: "video", label: "Video" },
  { value: "article", label: "Article" },
  { value: "pdf", label: "PDF" },
];

export default function Controls() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const initialQ = searchParams.get("q") || "";
  const initialType = searchParams.get("type") || "";

  const [q, setQ] = useState(initialQ);
  const [type, setType] = useState(initialType);

  // debounce q
  const [debouncedQ, setDebouncedQ] = useState(q);
  useEffect(() => {
    const id = setTimeout(() => setDebouncedQ(q), 300);
    return () => clearTimeout(id);
  }, [q]);

  // build URL with params
  const buildUrl = useMemo(() => {
    const params = new URLSearchParams(searchParams.toString());
    if (debouncedQ) params.set("q", debouncedQ); else params.delete("q");
    if (type) params.set("type", type); else params.delete("type");
    params.delete("cursor"); // reset pagination when filters change
    const qs = params.toString();
    return qs ? `${pathname}?${qs}` : pathname;
  }, [debouncedQ, type, pathname, searchParams]);

  useEffect(() => {
    // push when debounced q or type changes
    router.replace(buildUrl);
  }, [buildUrl, router]);

  const handleClear = () => {
    setQ("");
    setType("");
    const params = new URLSearchParams();
    router.replace(pathname);
  };

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-6">
      <div className="flex-1 flex gap-3">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search resources..."
          className="w-full sm:max-w-md px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          {TYPES.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
      </div>
      <div className="flex gap-3">
        <button
          onClick={handleClear}
          className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
        >
          Reset
        </button>
      </div>
    </div>
  );
}


