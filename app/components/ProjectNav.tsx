"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PROJECTS } from "@/lib/projects";

export function ProjectNav() {
  const pathname = usePathname();

  return (
    <nav
      dir="rtl"
      className="border-b bg-white shadow-sm"
      style={{ borderColor: "#D1E4F6" }}
    >
      <div className="mx-auto flex max-w-7xl justify-center overflow-x-auto">
        {PROJECTS.map((p) => {
          const isActive = pathname === p.href;
          return (
            <Link
              key={p.href}
              href={p.href}
              className="flex-shrink-0 border-b-[3px] px-6 py-3 text-sm font-semibold transition-colors"
              style={{
                borderBottomColor: isActive ? "#1565C0" : "transparent",
                color: isActive ? "#1565C0" : "#003366",
                backgroundColor: isActive ? "#EFF6FF" : "transparent",
              }}
            >
              {p.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
