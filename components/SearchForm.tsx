import BrandIcon from "./BrandIcon";

interface SearchFormProps {
  defaultValue?: string;
  className?: string;
  /** Use the large variant on the /search results page. */
  large?: boolean;
}

/**
 * Plain GET form pointing at /search. Works without JavaScript and is
 * recognised as a site search by crawlers (role="search", type="search").
 */
export default function SearchForm({ defaultValue = "", className = "", large = false }: SearchFormProps) {
  return (
    <form role="search" action="/search" method="get" className={`flex items-center ${className}`}>
      <label htmlFor={large ? "site-search-main" : "site-search"} className="sr-only">
        Search HandwritingMaker
      </label>
      <input
        id={large ? "site-search-main" : "site-search"}
        type="search"
        name="q"
        defaultValue={defaultValue}
        placeholder={large ? "Search tools, templates and guides" : "Search"}
        className={
          large
            ? "w-full rounded-l-xl border border-gray-300 bg-white px-4 py-3 text-base focus:border-indigo-500 focus:outline-none"
            : "w-[4.5rem] sm:w-36 rounded-l-full border border-gray-200 bg-gray-50 px-2.5 sm:px-3 py-1.5 text-xs sm:text-sm focus:border-indigo-400 focus:bg-white focus:outline-none"
        }
      />
      <button
        type="submit"
        className={
          large
            ? "rounded-r-xl bg-indigo-600 px-5 py-3 text-base font-semibold text-white hover:bg-indigo-700"
            : "rounded-r-full border border-l-0 border-gray-200 bg-indigo-50 px-2.5 sm:px-3 py-1.5 text-sm font-semibold text-indigo-600 hover:bg-indigo-100"
        }
      >
        {large ? "Search" : <BrandIcon name="search" size={16} />}
        {!large && <span className="sr-only">Search</span>}
      </button>
    </form>
  );
}
