import axios from "axios";

const API_URL = "http://localhost:5000/api/transactions";

const getToken = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  return {
    headers: {
      Authorization: `Bearer ${user.token}`,
    },
  };
};

// Get All
export const getTransactions = async () => {
  const res = await axios.get(API_URL, getToken());
  return res.data.transactions;
};

// Add
export const addTransaction = async (data) => {
  const res = await axios.post(API_URL, data, getToken());
  return res.data.transaction;
};

// Update
export const updateTransaction = async (id, data) => {
  const res = await axios.put(
    `${API_URL}/${id}`,
    data,
    getToken()
  );

  return res.data.transaction;
};

// Delete
export const deleteTransaction = async (id) => {
  const res = await axios.delete(
    `${API_URL}/${id}`,
    getToken()
  );

  return res.data;
};