function AnalyticsCards({ transactions }) {
  const totalTransactions = transactions.length;

  const incomeTransactions = transactions.filter(
    (item) => item.type === "income"
  );

  const expenseTransactions = transactions.filter(
    (item) => item.type === "expense"
  );

  const highestIncome =
    incomeTransactions.length > 0
      ? Math.max(
          ...incomeTransactions.map((item) =>
            Number(item.amount)
          )
        )
      : 0;

  const highestExpense =
    expenseTransactions.length > 0
      ? Math.max(
          ...expenseTransactions.map((item) =>
            Number(item.amount)
          )
        )
      : 0;

  const averageExpense =
    expenseTransactions.length > 0
      ? (
          expenseTransactions.reduce(
            (sum, item) =>
              sum + Number(item.amount),
            0
          ) / expenseTransactions.length
        ).toFixed(2)
      : 0;

  return (
    <div className="row mt-4">

      <div className="col-md-3 mb-3">
        <div className="card shadow border-0">
          <div className="card-body text-center">
            <h6>Total Transactions</h6>
            <h3>{totalTransactions}</h3>
          </div>
        </div>
      </div>

      <div className="col-md-3 mb-3">
        <div className="card shadow border-0 bg-success text-white">
          <div className="card-body text-center">
            <h6>Highest Income</h6>
            <h3>₹ {highestIncome}</h3>
          </div>
        </div>
      </div>

      <div className="col-md-3 mb-3">
        <div className="card shadow border-0 bg-danger text-white">
          <div className="card-body text-center">
            <h6>Highest Expense</h6>
            <h3>₹ {highestExpense}</h3>
          </div>
        </div>
      </div>

      <div className="col-md-3 mb-3">
        <div className="card shadow border-0 bg-warning">
          <div className="card-body text-center">
            <h6>Average Expense</h6>
            <h3>₹ {averageExpense}</h3>
          </div>
        </div>
      </div>

    </div>
  );
}

export default AnalyticsCards;