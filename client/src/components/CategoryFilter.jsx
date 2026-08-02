function CategoryFilter({
  category,
  setCategory,
}) {
  return (
    <div className="card shadow border-0 mt-3">
      <div className="card-body">

        <select
          className="form-select"
          value={category}
          onChange={(e) =>
            setCategory(e.target.value)
          }
        >
          <option value="All">
            All Categories
          </option>

          <option value="Salary">
            Salary
          </option>

          <option value="Freelance">
            Freelance
          </option>

          <option value="Food">
            Food
          </option>

          <option value="Shopping">
            Shopping
          </option>

          <option value="Travel">
            Travel
          </option>

          <option value="Rent">
            Rent
          </option>

          <option value="Bills">
            Bills
          </option>

          <option value="Health">
            Health
          </option>

          <option value="Education">
            Education
          </option>

          <option value="Entertainment">
            Entertainment
          </option>

        </select>

      </div>
    </div>
  );
}

export default CategoryFilter;