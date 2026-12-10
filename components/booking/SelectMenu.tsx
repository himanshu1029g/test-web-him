"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

type Props = {
  id: string;
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
};

export default function SelectMenu({ id, label, value, options, onChange }: Props) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(Math.max(0, options.indexOf(value)));
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function handlePointerDown(event: MouseEvent) {
      if (!wrapperRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    }
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  function openMenu() {
    const selectedIndex = options.indexOf(value);
    const nextIndex = Math.max(0, selectedIndex);
    setActiveIndex(nextIndex);
    setOpen(true);
    window.setTimeout(() => optionRefs.current[nextIndex]?.focus(), 0);
  }

  function select(index: number) {
    const option = options[index];
    if (!option) return;
    onChange(option);
    setOpen(false);
    triggerRef.current?.focus();
  }

  return (
    <div ref={wrapperRef} className="relative min-w-0">
      <span className="field-label block" id={`${id}-label`}>{label}</span>
      <button
        ref={triggerRef}
        type="button"
        role="combobox"
        aria-labelledby={`${id}-label`}
        aria-expanded={open}
        aria-controls={`${id}-options`}
        aria-haspopup="listbox"
        className="field flex items-center justify-between gap-2 bg-field text-left"
        onClick={() => open ? setOpen(false) : openMenu()}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            if (!open) openMenu();
          }
        }}
      >
        <span className="truncate">{value}</span>
        <ChevronDown aria-hidden="true" size={16} className={`shrink-0 text-leaf transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div
          id={`${id}-options`}
          role="listbox"
          aria-labelledby={`${id}-label`}
          className="absolute inset-x-0 top-full z-50 mt-1 max-h-56 overflow-y-auto rounded-xl border border-line bg-surface p-1 shadow-lift"
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              setOpen(false);
              triggerRef.current?.focus();
            } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
              event.preventDefault();
              const nextIndex = (activeIndex + (event.key === "ArrowDown" ? 1 : -1) + options.length) % options.length;
              setActiveIndex(nextIndex);
              optionRefs.current[nextIndex]?.focus();
            } else if (event.key === "Home" || event.key === "End") {
              event.preventDefault();
              const nextIndex = event.key === "Home" ? 0 : options.length - 1;
              setActiveIndex(nextIndex);
              optionRefs.current[nextIndex]?.focus();
            }
          }}
        >
          {options.map((option, index) => (
            <button
              ref={(node) => { optionRefs.current[index] = node; }}
              type="button"
              role="option"
              aria-selected={option === value}
              key={option}
              tabIndex={index === activeIndex ? 0 : -1}
              className={`flex min-h-11 w-full items-center justify-between gap-2 rounded-lg px-3 text-left text-sm font-semibold hover:bg-warm focus:bg-warm focus:outline-none ${
                option === value ? "bg-warm text-leaf" : ""
              }`}
              onFocus={() => setActiveIndex(index)}
              onClick={() => select(index)}
            >
              {option}
              {option === value && <Check aria-hidden="true" size={15} />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
