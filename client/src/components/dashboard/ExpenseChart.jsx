import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Pie } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
);

function ExpenseChart({ income, expense }) {
  const data = {
    labels: ["Income", "Expense"],

    datasets: [
      {
        data: [income, expense],

        backgroundColor: [
          "#198754",
          "#dc3545",
        ],
      },
    ],
  };

  return (
    <div className="card shadow mt-4">
      <div className="card-body">

        <h4 className="mb-4">
          Income vs Expense
        </h4>

        <Pie data={data} />

      </div>
    </div>
  );
}

export default ExpenseChart;