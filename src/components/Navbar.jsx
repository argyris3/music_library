import { useState } from 'react';
import { ChevronLeft, ChevronRight, Search, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import front from '../assets2/front.jpg';
import SearchResults from './SearchResults';

const Navbar = () => {
  const navigate = useNavigate();
  const [searchValue, setSearchValue] = useState('');
  const hasSearch = searchValue.trim().length > 0;

  return (
    <header className="relative z-30 mt-3 w-full shrink-0 px-3 text-white sm:mt-6 sm:px-5">
      <div className="flex items-center gap-2 sm:gap-4">
        <div className="flex shrink-0 items-center gap-1 text-slate-300">
          <button
            type="button"
            aria-label="Go back"
            onClick={() => navigate(-1)}
            className="rounded-full p-1 hover:bg-slate-800"
          >
            <ChevronLeft className="h-6 w-6 sm:h-8 sm:w-8" />
          </button>
          <button
            type="button"
            aria-label="Go forward"
            onClick={() => navigate(1)}
            className="rounded-full p-1 hover:bg-slate-800"
          >
            <ChevronRight className="h-6 w-6 sm:h-8 sm:w-8" />
          </button>
        </div>

        <div role="search" className="flex min-w-0 max-w-xl flex-1 items-center gap-2 rounded-3xl border border-slate-400 px-3 py-2 text-mist-200 focus-within:border-white">
          {!hasSearch && <Search aria-hidden="true" className="h-5 w-5 shrink-0" />}
          <input
            type="search"
            aria-label="Search artists, albums, and tracks"
            aria-controls="music-search-results"
            aria-expanded={hasSearch}
            autoComplete="off"
            placeholder="Search"
            value={searchValue}
            onChange={(event) => setSearchValue(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Escape') setSearchValue('');
            }}
            className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-mist-200 sm:text-lg"
          />
          {hasSearch && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => setSearchValue('')}
              className="shrink-0 rounded-full p-1 hover:bg-slate-700"
            >
              <X aria-hidden="true" className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="ml-auto flex shrink-0 items-center gap-2 text-slate-200">
          <img src={front} className="h-8 w-8 rounded-full sm:h-10 sm:w-10" alt="" />
          <p className="hidden text-lg italic sm:block">Argyrios</p>
        </div>
      </div>

      {hasSearch && <SearchResults query={searchValue} onSelect={() => setSearchValue('')} />}
    </header>
  );
};

export default Navbar;
