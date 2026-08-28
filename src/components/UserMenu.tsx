import { useEffect, useRef, useState } from "react";
import type { Patient } from "../lib/types";
import { initials } from "../lib/format";
import { ChevronDownIcon, LogOutIcon } from "./ui/icons";

export function UserMenu({ patient, onLogout }: { patient: Patient; onLogout: () => void }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function handlePointerDown(e: PointerEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="menu"
        aria-expanded={open}
        className="flex items-center gap-2 rounded-full py-1 pl-1 pr-2 transition-colors hover:bg-gray-100"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100 text-xs font-semibold text-indigo-700">
          {initials(patient.name)}
        </span>
        <span className="hidden text-sm font-medium text-gray-700 sm:inline">{patient.name}</span>
        <ChevronDownIcon className={`h-4 w-4 text-gray-400 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 top-full z-20 mt-2 w-56 overflow-hidden rounded-xl border border-gray-200 bg-white py-1 shadow-lg shadow-gray-900/10"
        >
          <div className="border-b border-gray-100 px-3.5 py-2.5">
            <p className="truncate text-sm font-medium text-gray-900">{patient.name}</p>
            <p className="truncate text-xs text-gray-500">{patient.email}</p>
          </div>
          <button
            role="menuitem"
            onClick={() => {
              setOpen(false);
              onLogout();
            }}
            className="flex w-full items-center gap-2 px-3.5 py-2.5 text-left text-sm text-gray-700 hover:bg-gray-50"
          >
            <LogOutIcon className="h-4 w-4 text-gray-400" />
            Log out
          </button>
        </div>
      )}
    </div>
  );
}
