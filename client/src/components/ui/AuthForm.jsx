import { useRef, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import Button from './Button';
import Field from './Field';

const FIELDS = {
  name: { label: 'Name', autoComplete: 'name', maxLength: 100 },
  email: { label: 'Email', type: 'email', autoComplete: 'email', spellCheck: false },
  password: { label: 'Password', type: 'password', autoComplete: 'current-password' },
  newPassword: { label: 'New password', type: 'password', autoComplete: 'new-password', minLength: 8, hint: 'At least 8 characters' }
};

// Carried from one of these pages to the next, so nobody types their address twice.
let typedEmail = '';

// `onSubmit` returns what went wrong, if anything did.
const AuthForm = ({ fields, submitLabel, loading, onSubmit }) => {
  const [form, setForm] = useState(() => Object.fromEntries(fields.map((field) => [field, field === 'email' ? typedEmail : ''])));
  const [problem, setProblem] = useState(null);
  const [isPasswordShown, setIsPasswordShown] = useState(false);
  const element = useRef(null);

  const handleChange = ({ target }) => {
    if (target.name === 'email') typedEmail = target.value;
    setProblem(null);
    setForm({ ...form, [target.name]: target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const message = await onSubmit(form);
    if (!message) {
      typedEmail = '';
      return;
    }
    setProblem(message);
    // The last field is the one most likely to need another go.
    const last = element.current?.elements[fields.at(-1)];
    last?.focus();
    last?.select();
  };

  const Icon = isPasswordShown ? EyeOff : Eye;
  const toggle = (
    <button
      type="button"
      onClick={() => setIsPasswordShown(!isPasswordShown)}
      aria-label={isPasswordShown ? 'Hide password' : 'Show password'}
      className="absolute right-0.5 top-0.5 grid h-11 w-11 place-items-center rounded-full text-mute transition hover:text-ink"
    >
      <Icon className="h-5 w-5" aria-hidden="true" />
    </button>
  );

  return (
    <form ref={element} onSubmit={handleSubmit} className="space-y-4">
      {fields.map((field) => {
        const { type, ...rest } = FIELDS[field];
        const isPassword = type === 'password';
        return (
          <Field
            key={field}
            id={field}
            name={field}
            required
            type={isPassword && isPasswordShown ? 'text' : type}
            inside={isPassword && toggle}
            value={form[field]}
            onChange={handleChange}
            {...rest}
          />
        );
      })}
      {problem && <p role="alert" className="animate-rise font-semibold text-danger">{problem}</p>}
      <Button type="submit" size="lg" disabled={loading} className="w-full">{loading ? 'One moment...' : submitLabel}</Button>
    </form>
  );
};

export default AuthForm;
