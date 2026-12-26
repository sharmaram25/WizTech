import { useState } from 'react';
import Button from './Button';
import Field from './Field';

const FIELDS = {
  name: { label: 'Name', autoComplete: 'name', maxLength: 100 },
  email: { label: 'Email', type: 'email', autoComplete: 'email' },
  password: { label: 'Password', type: 'password', autoComplete: 'current-password' },
  newPassword: { label: 'New password', type: 'password', autoComplete: 'new-password', minLength: 8, hint: 'At least 8 characters' }
};

const AuthForm = ({ fields, submitLabel, loading, onSubmit }) => {
  const [form, setForm] = useState(() => Object.fromEntries(fields.map((field) => [field, ''])));

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {fields.map((field) => (
        <Field
          key={field}
          id={field}
          name={field}
          required
          value={form[field]}
          onChange={(event) => setForm({ ...form, [field]: event.target.value })}
          {...FIELDS[field]}
        />
      ))}
      <Button type="submit" size="lg" disabled={loading} className="w-full">{loading ? 'One moment...' : submitLabel}</Button>
    </form>
  );
};

export default AuthForm;
