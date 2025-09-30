import React, { useEffect, useState } from "react";
import axiosSecure from "../../utils/axiosSecure";
import {
  PieChart, Pie, Cell, Tooltip, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer
} from "recharts";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#A855F7"];

const AdminAnalytics = () => {
  const [scholarshipStats, setScholarshipStats] = useState([]);
  const [applicationStats, setApplicationStats] = useState([]);

  // ✅ Fetch scholarships grouped by degree
  const fetchScholarships = async () => {
    try {
      const res = await axiosSecure.get(`/scholarships?limit=0`);
      const scholarships = res.data.scholarships || [];

      // Group by degree
      const grouped = scholarships.reduce((acc, s) => {
        const degree = s.degree || "Other";
        acc[degree] = (acc[degree] || 0) + 1;
        return acc;
      }, {});

      const chartData = Object.keys(grouped).map((key) => ({
        name: key,
        value: grouped[key],
      }));

      setScholarshipStats(chartData);
    } catch (err) {
      console.error("Error fetching scholarships:", err);
    }
  };

  // ✅ Fetch applications grouped by status
  const fetchApplications = async () => {
    try {
      const res = await axiosSecure.get(`/applications`);
      const applications = res.data || [];

      const grouped = applications.reduce((acc, a) => {
        const status = a.status || "pending";
        acc[status] = (acc[status] || 0) + 1;
        return acc;
      }, {});

      const chartData = Object.keys(grouped).map((key) => ({
        status: key,
        count: grouped[key],
      }));

      setApplicationStats(chartData);
    } catch (err) {
      console.error("Error fetching applications:", err);
    }
  };

  useEffect(() => {
    fetchScholarships();
    fetchApplications();
  }, []);

  return (
    <div className="p-6 bg-white shadow rounded">
      <h1 className="text-2xl font-bold mb-6">📊 Admin Analytics</h1>

      {/* <div className="grid grid-cols-1 lg:grid-cols-2 gap-8"> */}
        {/* Scholarships by Degree */}
        <div className="p-4 border rounded">
          <h2 className="text-lg font-semibold text-center mb-4">
            Scholarships by Degree
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={scholarshipStats}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label
              >
                {scholarshipStats.map((_, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Applications by Status */}
        {/* <div className="p-4 border rounded">
          <h2 className="text-lg font-semibold text-center mb-4">
            Applications by Status
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={applicationStats}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="status" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="count" fill="#2563eb" />
            </BarChart>
          </ResponsiveContainer>
        </div> */}
      {/* </div> */}
    </div>
  );
};

export default AdminAnalytics;
