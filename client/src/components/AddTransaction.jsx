import { useState, useEffect } from "react";
import {
  addTransaction,
  updateTransaction,
} from "../services/transactionService";

function AddTransaction({
  onSuccess,
  editTransaction,
  clearEdit,
}) {
  const [formData, setFormData] = useState({
    title: "",
    amount: "",
    category: "",
    type: "expense",
  });

  useEffect(() => {
    if (editTransaction) {
      setFormData({
        title: editTransaction.title,
        amount: editTransaction.amount,
        category: editTransaction.category,
        type: editTransaction.type,
      });
    }
  }, [editTransaction]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const resetForm = () => {
    setFormData({
      title: "",
      amount: "",
      category: "",
      type: "expense",
    });

    if (clearEdit) clearEdit();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editTransaction) {
        await updateTransaction(
          editTransaction._id,
          formData
        );

        alert("Transaction Updated Successfully");
      } else {
        await addTransaction(formData);

        alert("Transaction Added Successfully");
      }

      resetForm();

      if (onSuccess) onSuccess();

    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Something went wrong"
      );
    }
  };

  return (
    <div className="card shadow mt-4">
      <div className="card-body">

        <h4 className="mb-4">
          {editTransaction
            ? "Edit Transaction"
            : "Add Transaction"}
        </h4>

        <form onSubmit={handleSubmit}>

          <input
            className="form-control mb-3"
            placeholder="Title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
          />

          <input
            className="form-control mb-3"
            type="number"
            placeholder="Amount"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
            required
          />

          <select
            className="form-select mb-3"
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="">Select Category</option>

            <option>Salary</option>
            <option>Freelance</option>
            <option>Food</option>
            <option>Shopping</option>
            <option>Travel</option>
            <option>Rent</option>
            <option>Bills</option>
            <option>Health</option>
            <option>Education</option>
            <option>Entertainment</option>
          </select>

          <select
            className="form-select mb-3"
            name="type"
            value={formData.type}
            onChange={handleChange}
          >
            <option value="income">
              Income
            </option>

            <option value="expense">
              Expense
            </option>
          </select>

          <button className="btn btn-primary w-100">
            {editTransaction
              ? "Update Transaction"
              : "Save Transaction"}
          </button>

        </form>

      </div>
    </div>
  );
}

export default AddTransaction;