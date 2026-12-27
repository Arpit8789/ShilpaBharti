import { forwardRef } from "react";

type Base = { label: string; hint?: string; error?: string; name: string };

const box = "peer w-full border-0 border-b-[1.5px] border-dashed border-kohl/35 bg-transparent px-0 pb-2 pt-6 text-base text-kohl placeholder-transparent outline-none transition-colors focus:border-solid focus:border-sindoor";
const lab = "pointer-events-none absolute left-0 top-0 text-xs font-semibold uppercase tracking-[0.18em] text-kohl/55 transition-colors peer-focus:text-sindoor";

export const Input = forwardRef<HTMLInputElement, Base & React.InputHTMLAttributes<HTMLInputElement>>(function Input({ label, hint, error, name, ...rest }, ref) {
  return (
    <label className="relative block">
      <input ref={ref} id={name} name={name} placeholder={label} aria-invalid={!!error} aria-describedby={error ? `${name}-err` : undefined} className={box} {...rest} />
      <span className={lab}>{label}</span>
      {hint && !error && <span className="mt-1 block font-hand text-sm text-thread">{hint}</span>}
      {error && <span id={`${name}-err`} className="mt-1 block text-xs font-semibold text-sindoor">{error}</span>}
    </label>
  );
});

export function Textarea({ label, hint, error, name, ...rest }: Base & React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <label className="relative block">
      <textarea id={name} name={name} placeholder={label} rows={4} aria-invalid={!!error} className={`${box} resize-y`} {...rest} />
      <span className={lab}>{label}</span>
      {hint && !error && <span className="mt-1 block font-hand text-sm text-thread">{hint}</span>}
      {error && <span className="mt-1 block text-xs font-semibold text-sindoor">{error}</span>}
    </label>
  );
}

export function Select({ label, name, options, ...rest }: Base & { options: { value: string; label: string }[] } & React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <label className="relative block">
      <select id={name} name={name} className={`${box} appearance-none pr-6`} {...rest}>
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
      <span className={lab}>{label}</span>
      <span aria-hidden className="pointer-events-none absolute bottom-3 right-0 text-sm">↓</span>
    </label>
  );
}

export function Chips({ legend, options, value, onChange, multi = false }: { legend: string; options: string[]; value: string[]; onChange: (v: string[]) => void; multi?: boolean }) {
  return (
    <fieldset>
      <legend className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-kohl/55">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => {
          const on = value.includes(o);
          return (
            <button
              type="button"
              key={o}
              aria-pressed={on}
              onClick={() => onChange(multi ? (on ? value.filter((v) => v !== o) : [...value, o]) : on ? [] : [o])}
              className={`rounded-full border-[1.5px] px-4 py-2 text-sm transition-all ${on ? "border-kohl bg-kohl text-khadi" : "border-dashed border-kohl/35 hover:border-solid hover:border-kohl"}`}
            >
              {o}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
