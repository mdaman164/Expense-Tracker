import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
);

function MonthlyChart({ transactions }) {
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  const monthlyExpense = new Array(12).fill(0);

  transactions.forEach((item) => {
    if (item.type === "expense") {
      const month = new Date(item.date).getMonth();
      monthlyExpense[month] += Number(item.amount);
    }
  });

  const data = {
    labels: months,
    datasets: [
      {
        label: "Monthly Expense",
        data: monthlyExpense,
        backgroundColor: "#dc3545",
      },
    ],
  };

  return (
    <div className="card shadow mt-4">
      <div className="card-body">
        <h4 className="mb-4">
          Monthly Expense Report
        </h4>

        <Bar data={data} />
      </div>
    </div>
  );
}

export default MonthlyChart;