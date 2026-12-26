import { useId } from 'react';

// A labelled input. `as` can be 'textarea' or 'select'.
const Field = ({ label, hint, as: Input = 'input', className = '', id, ...props }) => {
  const generated = useId();
  const inputId = id ?? generated;

  return (
    <div className={className}>
      <label htmlFor={inputId} className="mb-1.5 block font-semibold">{label}</label>
      <Input
        id={inputId}
        aria-describedby={hint ? `${inputId}-hint` : undefined}
        className="field"
        {...props}
      />
      {hint && <p id={`${inputId}-hint`} className="mt-1.5 text-sm text-mute">{hint}</p>}
    </div>
  );
};

export const Checkbox = ({ label, ...props }) => (
  <label className="flex min-h-[2.75rem] cursor-pointer items-center gap-3">
    <input type="checkbox" className="h-6 w-6 accent-current" {...props} />
    {label}
  </label>
);

export default Field;
