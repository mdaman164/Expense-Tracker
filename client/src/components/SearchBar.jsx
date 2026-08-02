function SearchBar({ search, setSearch }) {
  return (
    <div className="card shadow border-0 mt-4">

      <div className="card-body">

        <input
          className="form-control"
          placeholder="🔍 Search by title or category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

      </div>

    </div>
  );
}

export default SearchBar;