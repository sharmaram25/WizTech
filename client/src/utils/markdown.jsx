import { Link } from 'react-router-dom';

// The small part of Markdown that articles use: headings, paragraphs, lists, quotes, bold
// and links. It builds React elements, so nothing an author types can run as code.
const INLINE = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;

const link = (label, target, key) => {
  if (/^\/(?!\/)/.test(target)) return <Link key={key} to={target}>{label}</Link>;
  if (/^https?:\/\//.test(target)) return <a key={key} href={target} target="_blank" rel="noreferrer">{label}</a>;
  return label;
};

const inline = (text) => {
  const parts = [];
  let end = 0;
  for (const match of text.matchAll(INLINE)) {
    parts.push(text.slice(end, match.index));
    parts.push(match[1] ? <strong key={match.index}>{match[1]}</strong> : link(match[2], match[3], match.index));
    end = match.index + match[0].length;
  }
  parts.push(text.slice(end));
  return parts;
};

const block = (text, key) => {
  if (text.startsWith('### ')) return <h3 key={key}>{inline(text.slice(4))}</h3>;
  if (text.startsWith('## ')) return <h2 key={key}>{inline(text.slice(3))}</h2>;
  if (text.startsWith('> ')) return <blockquote key={key}>{inline(text.replace(/^> ?/gm, ''))}</blockquote>;
  if (/^[-*] /.test(text)) {
    return <ul key={key}>{text.split('\n').map((line, i) => <li key={i}>{inline(line.replace(/^[-*] /, ''))}</li>)}</ul>;
  }
  return <p key={key}>{inline(text)}</p>;
};

const Markdown = ({ children }) => (
  <div className="prose text-lg leading-relaxed sm:text-xl sm:leading-relaxed">
    {children.trim().split(/\n\s*\n/).map(block)}
  </div>
);

export const productsIn = (text) => [...new Set([...text.matchAll(/\]\(\/product\/([\w-]+)\)/g)].map((match) => match[1]))];

export default Markdown;
