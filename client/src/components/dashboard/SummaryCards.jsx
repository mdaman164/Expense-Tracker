function SummaryCards({ summary }) {
  return (
    <div className="row mt-4">

      <div className="col-md-4 mb-3">
        <div className="card shadow border-0 bg-primary text-white">
          <div className="card-body text-center">
            <h5>Total Balance</h5>
            <h2>₹ {summary.balance}</h2>
          </div>
        </div>
      </div>

      <div className="col-md-4 mb-3">
        <div className="card shadow border-0 bg-success text-white">
          <div className="card-body text-center">
            <h5>Total Income</h5>
            <h2>₹ {summary.income}</h2>
          </div>
        </div>
      </div>

      <div className="col-md-4 mb-3">
        <div className="card shadow border-0 bg-danger text-white">
          <div className="card-body text-center">
            <h5>Total Expense</h5>
            <h2>₹ {summary.expense}</h2>
          </div>
        </div>
      </div>

    </div>
  );
}

export default SummaryCards;