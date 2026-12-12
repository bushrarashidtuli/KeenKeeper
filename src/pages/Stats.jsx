
import { useState } from "react";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const COLORS = ["#16a34a", "#3b82f6", "#a855f7"];

const Stats = () => {
  const [activities] = useState(() => {
    return JSON.parse(localStorage.getItem("activities")) || [];
  });

  const chartData = [
    {
      name: "Call",
      value: activities.filter((item) => item.type === "Call").length,
    },
    {
      name: "Text",
      value: activities.filter((item) => item.type === "Text").length,
    },
    {
      name: "Video",
      value: activities.filter((item) => item.type === "Video").length,
    },
  ];

  const totalActivities = activities.length;

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-5xl mx-auto px-4">

        {/* Heading */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Friendship Analytics
          </h1>

          <p className="text-gray-500 mt-2">
            Understand how you stay connected with your friends.
          </p>
        </div>

        {/* Total Activities */}
        <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-6 mb-6">
          <p className="text-sm text-gray-500">
            Total Check-Ins
          </p>

          <h2 className="text-4xl font-bold text-green-700 mt-3">
            {totalActivities}
          </h2>

          <p className="text-sm text-gray-500 mt-2">
            Friendship activities recorded so far.
          </p>
        </div>

        {/* Chart */}
        <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-5">
            Communication Breakdown
          </h2>

          {totalActivities === 0 ? (
            <div className="py-16 text-center">
              <p className="text-gray-500">
                No activity data available yet.
              </p>

              <p className="text-sm text-gray-400 mt-2">
                Start checking in with your friends to see your analytics.
              </p>
            </div>
          ) : (
            <div className="w-full h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    outerRadius={110}
                    dataKey="value"
                    nameKey="name"
                    label
                  >
                    {chartData.map((entry, index) => (
                      <Cell
                        key={entry.name}
                        fill={COLORS[index]}
                      />
                    ))}
                  </Pie>

                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default Stats;
