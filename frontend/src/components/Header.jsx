import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header className="border-b border-slate-800">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-3">
          <span className="rounded-md bg-indigo-600 px-2.5 py-1 text-sm font-bold tracking-wide">
            CC
          </span>
          <span className="text-lg font-semibold tracking-wide">CC GEN</span>
        </Link>
        <span className="hidden text-sm text-slate-400 sm:block">
          Local-first AI caption generator &amp; editor
        </span>
      </div>
    </header>
  );
}
