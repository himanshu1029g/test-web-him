"use client";

import { useEffect, useRef, useState } from "react";
import { DayPicker } from "react-day-picker";
import { CalendarDays, ChevronDown } from "lucide-react";

type Props = {
  id: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
};

function toLocalDate(value: string) {
  if (!value) return undefined;
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day, 12);
}

function toISODate(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export default function CalendarDatePicker({ id, value, error, onChange }: Props) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const selected = toLocalDate(value);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  useEffect(() => {
    if (!open) return;
    function handlePointerDown(event: MouseEvent) {
      if (!wrapperRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={wrapperRef} className="relative min-w-0">
      <label className="field-label" htmlFor={id}>Travel date</label>
      <button
        id={id}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-describedby={error ? `${id}-error` : undefined}
        className="field flex items-center justify-between gap-2 bg-field text-left"
        onClick={() => setOpen((current) => !current)}
      >
        <span className={selected ? "truncate text-ink" : "truncate text-ink/45"}>
          {selected
            ? new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric" }).format(selected)
            : "Select date"}
        </span>
        <span className="flex shrink-0 items-center gap-1 text-leaf">
          <CalendarDays aria-hidden="true" size={17} />
          <ChevronDown aria-hidden="true" size={14} />
        </span>
      </button>
      {error && <p id={`${id}-error`} className="mt-1 text-xs font-bold text-red-700">{error}</p>}
      {open && (
        <div
          role="dialog"
          aria-label="Choose travel date"
          className="booking-calendar absolute left-0 top-full z-50 mt-2 rounded-2xl border border-line bg-surface p-3 shadow-lift"
        >
          <DayPicker
            mode="single"
            selected={selected}
            onSelect={(date) => {
              if (!date) return;
              onChange(toISODate(date));
              setOpen(false);
            }}
            disabled={{ before: today }}
            showOutsideDays={false}
            autoFocus
          />
        </div>
      )}
    </div>
  );
}
