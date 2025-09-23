// src/Pages/Scholarships/AllScholarships.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router";

const AllScholarships = () => {
  const [scholarships, setScholarships] = useState([]);

  useEffect(() => {
    const fetchScholarships = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_URL}/scholarships`);
        setScholarships(res.data);
      } catch (error) {
        console.error("Error fetching scholarships:", error);
      }
    };

    fetchScholarships();
  }, []);

  return (
    <div className="py-12 max-w-6xl mx-auto px-4">
      <h2 className="text-3xl font-bold text-blue-900 mb-8">🎓 All Scholarships</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {scholarships.map((scholarship) => (
          <div
            key={scholarship._id}
            className="bg-white shadow-md rounded-xl p-5 border hover:shadow-xl transition flex flex-col"
          >
            <img
              src={scholarship.universityImage}
              alt={scholarship.universityName}
              className="w-full h-40 object-cover rounded-lg mb-4"
            />
            <h3 className="text-xl font-semibold text-blue-800 mb-2">
              {scholarship.scholarshipName}
            </h3>
            <p className="text-gray-600 mb-1">{scholarship.universityName}</p>
            <p className="text-sm text-gray-500 mb-2">
              {scholarship.city}, {scholarship.country}
            </p>
            <p className="text-sm mb-4">
              <span className="font-bold">Application Fees:</span> ${scholarship.applicationFees}
            </p>

            <div className="mt-auto flex justify-end gap-2">
              <Link
                to={`/scholarships/${scholarship._id}`}
                className="px-3 py-2 bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded text-sm"
              >
                View Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllScholarships;
