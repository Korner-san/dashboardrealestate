export type Project = {
  label: string;
  href: string;
  filter: string | null;
};

export const PROJECTS: Project[] = [
  { label: "כל הפרויקטים", href: "/", filter: null },
  { label: "YTOWN", href: "/ytown", filter: "YTOWN" },
  { label: "אזור", href: "/azor", filter: "אזור" },
  { label: "סלקטד", href: "/selekted", filter: "סלקטד" },
];
