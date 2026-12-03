type SearchBarProps = {
  search: string
  setSearch: (search: string) => void
}

export default function SearchBar({ search, setSearch }: SearchBarProps) {
  return (
    <input
      type="search"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      placeholder="Search by name, role, year. Type !tl to see team leaders"
      className="text-base md:text-lg col-span-2 w-full min-w-0 border-2 border-white/50 bg-dark px-3 py-3 text-white focus:border-hulen-yellow focus:outline-none md:col-span-1"
    ></input>
  )
}
