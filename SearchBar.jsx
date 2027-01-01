import { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
export default function SearchBar({ value = '', onSearch, live = false, id }) {
  const [text, setText] = useState(value);
  useEffect(() => setText(value), [value]);
  return (
    <form className="search" role="search" onSubmit={(e) => { e.preventDefault(); onSearch(text.trim()); }}>
      <label htmlFor={id} className="sr-only">Search products</label>
      <input id={id} type="search" placeholder="Search boards, sensors, motors…" value={text}
        onChange={(e) => { setText(e.target.value); if (live) onSearch(e.target.value); }} />
      <button type="submit" aria-label="Search"><Search size={17} /></button>
    </form>
  );
}
