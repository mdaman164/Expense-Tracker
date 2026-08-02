import Navbar from "../components/Navbar";

import SummaryCards from "../components/dashboard/SummaryCards.jsx";
import AnalyticsCards from "../components/dashboard/AnalyticsCards.jsx";
import ExpenseChart from "../components/dashboard/ExpenseChart.jsx";
import MonthlyChart from "../components/dashboard/MonthlyChart.jsx";

import SearchBar from "../components/SearchBar";
import AddTransaction from "../components/AddTransaction";
import TransactionList from "../components/TransactionList";

import { useEffect, useState } from "react";
import { getTransactions } from "../services/transactionService";

function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user"));

  const [transactions, setTransactions] = useState([]);
  const [filteredTransactions, setFilteredTransactions] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editTransaction, setEditTransaction] = useState(null);

  const [summary, setSummary] = useState({
    balance: 0,
    income: 0,
    expense: 0,
  });

  const loadTransactions = async () => {
    try {
      const data = await getTransactions();

      setTransactions(data);
      setFilteredTransactions(data);

      let income = 0;
      let expense = 0;

      data.forEach((item) => {
        if (item.type === "income") {
          income += Number(item.amount);
        } else {
          expense += Number(item.amount);
        }
      });

      setSummary({
        income,
        expense,
        balance: income - expense,
      });
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadTransactions();
  }, []);

  useEffect(() => {
    const filtered = transactions.filter((item) => {
      return (
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.category.toLowerCase().includes(search.toLowerCase())
      );
    });

    setFilteredTransactions(filtered);
  }, [search, transactions]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.href = "/";
  };

  const handleSuccess = () => {
    setShowForm(false);
    setEditTransaction(null);
    loadTransactions();
  };

  const clearEdit = () => {
    setEditTransaction(null);
  };

  return (
    <>
      <Navbar user={user} onLogout={handleLogout} />

      <div className="container mt-4">

        <SummaryCards summary={summary} />

        <AnalyticsCards transactions={transactions} />

        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        <div className="text-end mt-4 mb-3">
          <button
            className="btn btn-primary"
            onClick={() => {
              setShowForm(!showForm);

              if (showForm) {
                clearEdit();
              }
            }}
          >
            {showForm ? "Close Form" : "+ Add Transaction"}
          </button>
        </div>

        {showForm && (
          <AddTransaction
            onSuccess={handleSuccess}
            editTransaction={editTransaction}
            clearEdit={clearEdit}
          />
        )}

        <TransactionList
          transactions={filteredTransactions}
          refreshTransactions={loadTransactions}
          setEditTransaction={setEditTransaction}
          setShowForm={setShowForm}
        />

        <div className="row mt-4">
          <div className="col-lg-6 mb-4">
            <ExpenseChart
              income={summary.income}
              expense={summary.expense}
            />
          </div>

          <div className="col-lg-6 mb-4">
            <MonthlyChart
              transactions={transactions}
            />
          </div>
        </div>

      </div>
    </>
  );
}

export default Dashboard;