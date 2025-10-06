// src/Components/Home/TopScholarships.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router";

const TopScholarships = () => {
  const [scholarships, setScholarships] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTopScholarships = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_URL}/top-scholarships`);
        // setScholarships(res.data);
        setScholarships(Array.isArray(res.data) ? res.data : res.data.scholarships || []);

      } catch (error) {
        console.error("Error fetching top scholarships:", error);
      }
    };

    fetchTopScholarships();
  }, []);

  return (
    <div className="py-12 bg-gray-50">
      <h2 className="text-3xl font-bold text-center text-blue-900 mb-8">
        🎓 Top Scholarships
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto px-4">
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

            <div className="mt-auto flex items-center justify-between gap-2">
              <button
                onClick={() => navigate("/scholarships")}
                className="px-3 py-2 bg-gray-100 rounded text-sm"
              >
                More
              </button>

              {/* View Details button */}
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

      {/* Show All Scholarships Button */}
      <div className="text-center mt-8">
        <button
          onClick={() => navigate("/scholarships")}
          className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-lg hover:from-blue-700 hover:to-blue-900 transition"
        >
          View All Scholarships
        </button>
      </div>
    </div>
  );
};

export default TopScholarships;
