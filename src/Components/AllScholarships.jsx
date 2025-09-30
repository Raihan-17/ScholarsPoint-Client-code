// src/Pages/Scholarships/AllScholarships.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router";

const AllScholarships = () => {
  const [scholarships, setScholarships] = useState([]);
  const [search, setSearch] = useState("");
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const itemsPerPage = 6;

  // Fetch scholarships with pagination
  useEffect(() => {
    const fetchScholarships = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_URL}/scholarships`, {
          params: {
            page: currentPage,
            limit: itemsPerPage,
            search: search
          }
        });
        
        setScholarships(res.data.scholarships || []);
        setTotalPages(Math.ceil(res.data.total / itemsPerPage));
      } catch (err) {
        console.error(err);
        setScholarships([]);
      }
    };

    fetchScholarships();
  }, [currentPage, search]); // Re-fetch when page or search changes

  // Handle search - reset to page 1 when searching
  const handleSearch = () => {
    setCurrentPage(1);
  };

  return (
    <div className="py-12 max-w-6xl mx-auto px-4">
      <h2 className="text-3xl font-bold text-blue-900 mb-8">🎓 All Scholarships</h2>

      {/* Search Box */}
      <div className="flex gap-2 mb-6">
        <input
          type="text"
          placeholder="Search by Scholarship, University, or Degree..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
          className="border p-2 rounded w-full"
        />
        <button
          onClick={handleSearch}
          className="px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded"
        >
          Search
        </button>
      </div>

      {/* Scholarships Count */}
      <div className="mb-4 text-gray-600">
        Showing {scholarships.length} scholarships
      </div>

      {/* Scholarships Grid */}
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
              <span className="font-bold">Degree:</span> {scholarship.degree}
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

      {/* No Results Message */}
      {scholarships.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          No scholarships found. Try a different search.
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center mt-8 gap-2">
          {/* Previous Button */}
          <button
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="px-3 py-1 rounded bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
          >
            Previous
          </button>

          {/* Page Numbers */}
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i + 1}
              onClick={() => setCurrentPage(i + 1)}
              className={`px-3 py-1 rounded ${
                currentPage === i + 1
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 hover:bg-gray-300"
              }`}
            >
              {i + 1}
            </button>
          ))}

          {/* Next Button */}
          <button
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="px-3 py-1 rounded bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default AllScholarships;