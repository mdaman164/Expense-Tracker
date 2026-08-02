function DateFilter({ filter, setFilter }) {
  return (
    <div className="card shadow border-0 mt-3">
      <div className="card-body">

        <select
          className="form-select"
          value={filter}
          onChange={(e) =>
            setFilter(e.target.value)
          }
        >
          <option value="All">
            All Time
          </option>

          <option value="Today">
            Today
          </option>

          <option value="Week">
            This Week
          </option>

          <option value="Month">
            This Month
          </option>

          <option value="Year">
            This Year
          </option>

        </select>

      </div>
    </div>
  );
}

export default DateFilter;