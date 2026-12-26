import { Link } from 'react-router-dom';

const variants = {
  solid: 'bg-ink text-room',
  accent: 'bg-accent text-on-accent',
  quiet: 'bg-wash text-ink hover:bg-line',
  danger: 'bg-wash text-danger hover:bg-line'
};

const sizes = {
  sm: 'min-h-[2.75rem] px-4 text-sm',
  md: 'min-h-[3rem] px-6',
  lg: 'min-h-[3.75rem] px-8 text-lg'
};

// Renders a link when given `to`, otherwise a button.
const Button = ({ to, variant = 'solid', size = 'md', type = 'button', className = '', children, ...props }) => {
  const look = `inline-flex items-center justify-center gap-2 rounded-full text-center font-semibold transition duration-300 ease-spring active:scale-95 disabled:opacity-50 disabled:pointer-events-none ${variants[variant]} ${sizes[size]} ${className}`;

  return to ? (
    <Link to={to} className={look} {...props}>{children}</Link>
  ) : (
    <button type={type} className={look} {...props}>{children}</button>
  );
};

export default Button;
