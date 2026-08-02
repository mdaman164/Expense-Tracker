import { deleteTransaction } from "../services/transactionService";

function TransactionList({
  transactions,
  refreshTransactions,
  setEditTransaction,
  setShowForm,
}) {
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this transaction?"
    );

    if (!confirmDelete) return;

    try {
      await deleteTransaction(id);

      alert("Transaction Deleted Successfully");

      refreshTransactions();
    } catch (err) {
      alert(err.response?.data?.message || "Delete Failed");
    }
  };

  const handleEdit = (transaction) => {
    setEditTransaction(transaction);
    setShowForm(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  if (transactions.length === 0) {
    return (
      <div className="card shadow mt-4">
        <div className="card-body text-center">
          <h4>No Transactions Found</h4>

          <p className="text-muted">
            Add your first income or expense.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="card shadow mt-4">
      <div className="card-header">
        <h4 className="mb-0">
          Transaction History
        </h4>
      </div>

      <div className="table-responsive">
        <table className="table table-hover mb-0">
          <thead className="table-dark">
            <tr>
              <th>Title</th>
              <th>Category</th>
              <th>Type</th>
              <th>Amount</th>
              <th>Date</th>
              <th width="180">Action</th>
            </tr>
          </thead>

          <tbody>
            {transactions.map((item) => (
              <tr key={item._id}>
                <td>{item.title}</td>

                <td>{item.category}</td>

                <td>
                  <span
                    className={
                      item.type === "income"
                        ? "badge bg-success"
                        : "badge bg-danger"
                    }
                  >
                    {item.type}
                  </span>
                </td>

                <td>₹ {item.amount}</td>

                <td>
                  {new Date(item.date).toLocaleDateString()}
                </td>

                <td>
                  <button
                    className="btn btn-warning btn-sm me-2"
                    onClick={() => handleEdit(item)}
                  >
                    Edit
                  </button>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(item._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default TransactionList;