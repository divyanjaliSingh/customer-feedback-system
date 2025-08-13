import React from "react";
import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function FeedbackChart({ feedbacks }) {
  const ratingsCount = [1, 2, 3, 4, 5].map(
    (rating) => feedbacks.filter((f) => f.rating === rating).length
  );

  const data = {
    labels: ["1 Star", "2 Stars", "3 Stars", "4 Stars", "5 Stars"],
    datasets: [
      {
        label: "Number of Feedbacks",
        data: ratingsCount,
        backgroundColor: "#FF6500",
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: "top" },
    },
  };

  return (
    <div className="chart-container card">
      <h2>Ratings Overview</h2>
      <Bar data={data} options={options} />
    </div>
  );
}
