import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";
import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

import axios from "axios";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function Analytics() {

  const [open, setOpen] =
    useState(true);

  const [salesData, setSalesData] =
    useState([]);

  const [labels, setLabels] =
    useState([]);

  /* FETCH REAL DATA */
  useEffect(() => {

    const fetchData =
      async () => {

        try {

          const res =
            await axios.get(
              "https://inventory-backend-lw0w.onrender.com/api/sales"
            );

          const months =
            res.data.map(
              (item) =>
                item.month
            );

          const sales =
            res.data.map(
              (item) =>
                item.total
            );

          setLabels(months);

          setSalesData(sales);

        } catch (error) {

          console.log(
            error
          );
        }
      };

    fetchData();
  }, []);

  const data = {

    labels: labels,

    datasets: [
      {
        label: "Sales",
        data: salesData,
        backgroundColor:
          "rgba(34, 197, 94, 0.6)",
        borderRadius: 10,
      },
    ],
  };

  const options = {

    responsive: true,

    plugins: {

      legend: {
        position: "top",
      },

      title: {
        display: true,
        text: "Sales Analytics Dashboard",
      },
    },
  };

  return (
    <div className="flex">

      <Sidebar open={open} />

      <div
        className={`flex-1 transition-all ${
          open
            ? "ml-64"
            : "ml-20"
        }`}
      >

        <Navbar
          setOpen={setOpen}
        />

        <div className="p-10 bg-gray-100 dark:bg-gray-900 min-h-screen">

          <h1 className="text-4xl font-bold mb-10 dark:text-white">
            Analytics Dashboard
          </h1>

          {/* CHART */}
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">

            <Bar
              data={data}
              options={options}
            />

          </div>

        </div>

      </div>

    </div>
  );
}

export default Analytics;