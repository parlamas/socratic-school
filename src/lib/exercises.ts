// src/lib/exercises.ts

export type Exercise = {
  href: string;
  title: string;
  desc: string;
  group: string;
};

export const exerciseGroups = [
  "English",
  "Danish",
  "Multilingual",
  "Math",
  "Grammar",
  "Philosophy",
];

export const exercises: Exercise[] = [
  { group: "English", href: "/english/ex-001", title: "English — Exercise 1", desc: "Fill in the blank: a, an, some, the, any, or leave the blank empty" },
  { group: "English", href: "/english/ex-002", title: "English — Exercise 2", desc: "Insert: the, a, an, some, any, no, or leave the blank empty" },
  { group: "English", href: "/english/ex-003", title: "English — Exercise 3", desc: "Insert an article (a, an, the) where necessary, or leave the blank empty" },
  { group: "English", href: "/english/ex-004", title: "English — Exercise 4", desc: "Articles or possessives (my, his, her, our, your, their) with body parts and clothing" },
  { group: "English", href: "/english/ex-005", title: "English — Exercise 5", desc: "Insert a, an, or one where necessary" },
  { group: "Danish", href: "/danish/lesson-001", title: "Danish — Lesson 1", desc: "" },
  { group: "Danish", href: "/danish/ex-001", title: "Danish — Exercise 1", desc: "" },
  { group: "Danish", href: "/danish/lesson-002", title: "Danish — Lesson 2", desc: "" },
  { group: "Danish", href: "/danish/ex-002", title: "Danish — Exercise 2", desc: "" },
  { group: "Danish", href: "/danish/lesson-003", title: "Danish — Lesson 3", desc: "For vs. fordi — explanation vs. cause" },
  { group: "Danish", href: "/isi/synes-eller-tror.html", title: "Danish — Synes eller tror", desc: "" },
  { group: "Danish", href: "/isi/for-eller-fordi.html", title: "Danish — For eller fordi", desc: "" },
  { group: "Danish", href: "/isi/n-a.html", title: "Danish — Nouns and adjectives", desc: "" },
  { group: "Multilingual", href: "/multilingual/ex-001", title: "Multilingual — Exercise 1", desc: "" },
  { group: "Multilingual", href: "/multilingual/ex-002", title: "Multilingual — Exercise 2", desc: "" },
  { group: "Math", href: "/math/ekp", title: "Math — LCM (Ελάχιστο Κοινό Πολλαπλάσιο)", desc: "" },
  { group: "Math", href: "/math/mkd", title: "Math — GCD (Μέγιστος Κοινός Διαιρέτης)", desc: "" },
  { group: "Math", href: "/math/ld", title: "Math — Long Division", desc: "" },
  { group: "Math", href: "/math/mc", title: "Math — Fractions & Mixed Numbers", desc: "" },
  { group: "Grammar", href: "/grammar", title: "Grammar", desc: "" },
  { group: "Philosophy", href: "/metaphysics", title: "Metaphysics", desc: "" },
  { group: "Philosophy", href: "/republic", title: "The Republic", desc: "" },
  { group: "Philosophy", href: "/symposium", title: "Symposium", desc: "" },
];