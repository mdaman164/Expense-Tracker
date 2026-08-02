function Navbar({ user, onLogout }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow">
      <div className="container-fluid">

        <span className="navbar-brand fw-bold">
          💰 Expense Tracker Pro
        </span>

        <div className="d-flex align-items-center">

          <span className="text-white me-3">
            Welcome, <strong>{user?.name}</strong>
          </span>

          <button
            className="btn btn-light btn-sm"
            onClick={onLogout}
          >
            Logout
          </button>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;