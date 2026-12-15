// src/app/exercises/page.tsx

import Link from "next/link";
import { exercises } from "../../lib/exercises";



export default function ExercisesPage() {
  return (
    <main className="min-h-screen bg-white">
      <div className="font-dm max-w-xl mx-auto px-6 py-10">
        <h1 className="font-garamond text-2xl font-medium mb-2">Exercises</h1>
        <p className="text-sm text-gray-500 mb-8">
          Free to try — no account needed.
        </p>

        <div className="flex flex-col gap-3">
          {exercises.map((ex) => (
            <Link
              key={ex.href}
              href={ex.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col border border-gray-200 rounded-xl px-5 py-4 hover:border-gray-400 hover:bg-gray-50 transition-colors no-underline"
            >
              <span className="font-garamond text-base font-medium text-gray-900">
                {ex.title}
              </span>
              {ex.desc && (
                <span className="text-xs text-gray-500 mt-0.5">{ex.desc}</span>
              )}
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}