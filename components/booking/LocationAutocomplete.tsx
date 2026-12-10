"use client";

import { useMemo, useRef, useState } from "react";
import { MapPin, Search } from "lucide-react";
import type { LocationOption } from "@/data/location-options";

type Props = {
  id: string;
  label: string;
  value: string;
  options: LocationOption[];
  placeholder: string;
  error?: string;
  onChange: (value: string) => void;
};

export default function LocationAutocomplete({
  id,
  label,
  value,
  options,
  placeholder,
  error,
  onChange,
}: Props) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const matches = useMemo(() => {
    const query = value.trim().toLocaleLowerCase();
    const filtered = query
      ? options.filter((option) => option.label.toLocaleLowerCase().includes(query))
      : options;
    return filtered.slice(0, 7);
  }, [options, value]);

  function choose(option: LocationOption) {
    onChange(option.label);
    setOpen(false);
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Escape") {
      setOpen(false);
      return;
    }

    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      setOpen(true);
      if (matches.length === 0) return;
      setActiveIndex((index) => {
        const direction = event.key === "ArrowDown" ? 1 : -1;
        return (index + direction + matches.length) % matches.length;
      });
      return;
    }

    if (event.key === "Enter" && open && matches[activeIndex]) {
      event.preventDefault();
      choose(matches[activeIndex]);
    }
  }

  return (
    <div className="relative min-w-0">
      <label className="field-label" htmlFor={id}>{label}</label>
      <div className="relative">
        <MapPin aria-hidden="true" size={17} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-leaf" />
        <input
          ref={inputRef}
          id={id}
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={open && matches.length > 0}
          aria-controls={`${id}-suggestions`}
          aria-activedescendant={open && matches[activeIndex] ? `${id}-option-${activeIndex}` : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          autoComplete="off"
          className="field bg-field pl-9"
          value={value}
          onChange={(event) => {
            onChange(event.target.value);
            setActiveIndex(0);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onBlur={(event) => {
            if (!event.relatedTarget?.closest(`[data-location-list="${id}"]`)) {
              window.setTimeout(() => setOpen(false), 120);
            }
          }}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
        />
      </div>
      {error && <p id={`${id}-error`} className="mt-1 text-xs font-bold text-red-700">{error}</p>}
      {open && matches.length > 0 && (
        <div
          id={`${id}-suggestions`}
          role="listbox"
          aria-label={`${label} suggestions`}
          data-location-list={id}
          className="absolute inset-x-0 top-full z-50 mt-1 max-h-52 overflow-y-auto rounded-xl border border-line bg-surface p-1 shadow-lift"
        >
          {matches.map((option, index) => (
            <button
              type="button"
              role="option"
              aria-selected={value === option.label}
              id={`${id}-option-${index}`}
              key={option.label}
              tabIndex={-1}
              className={`flex min-h-11 w-full items-start gap-2 rounded-lg px-3 py-2 text-left text-sm transition hover:bg-warm ${
                index === activeIndex ? "bg-warm" : ""
              }`}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => choose(option)}
            >
              <Search aria-hidden="true" size={15} className="mt-0.5 shrink-0 text-leaf" />
              <span className="leading-5">{option.label}</span>
            </button>
          ))}
          <p className="px-3 py-2 text-[11px] leading-4 text-ink/55">
            Select a suggestion or enter a full address.
          </p>
        </div>
      )}
    </div>
  );
}
