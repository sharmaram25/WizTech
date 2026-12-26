import { roomStyle } from '../../utils/colour';

const TONES = ['#ffc83d', '#ff9a8b', '#8fd3c8', '#9db8ff', '#d4b3ff', '#b7d977', '#ffb0d0', '#c9a27e'];

const toneFor = (name) => TONES[[...name].reduce((sum, letter) => sum + letter.codePointAt(0), 0) % TONES.length];

const initials = (name) => {
  const words = name.trim().split(/\s+/);
  return `${words[0]?.[0] ?? ''}${words.length > 1 ? words.at(-1)[0] : ''}`.toUpperCase();
};

const Avatar = ({ name, className = 'h-10 w-10 text-sm' }) => (
  <span
    aria-hidden="true"
    style={roomStyle(toneFor(name))}
    className={`grid flex-shrink-0 place-items-center rounded-full bg-room font-bold text-ink ${className}`}
  >
    {initials(name)}
  </span>
);

export default Avatar;
