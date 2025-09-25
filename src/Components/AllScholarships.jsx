// src/Pages/Scholarships/AllScholarships.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router";

const AllScholarships = () => {
  const [scholarships, setScholarships] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6; // 👈 Show 6 scholarships per page

  useEffect(() => {
const fetchScholarships = async () => {
  try {
    const res = await axios.get(`${import.meta.env.VITE_API_URL}/scholarships`);
    setFiltered(res.data.scholarships || []); // ✅ ensure it's always an array
  } catch (err) {
    console.error(err);
    setFiltered([]); // fallback to empty array
  }
};

    fetchScholarships();
  }, []);

  // --- Search Function ---
  const handleSearch = () => {
    if (!search.trim()) {
      setFiltered(scholarships);
      setCurrentPage(1);
      return;
    }

    const query = search.toLowerCase();
    const results = scholarships.filter((s) =>
      s.scholarshipName?.toLowerCase().includes(query) ||
      s.universityName?.toLowerCase().includes(query) ||
      s.degree?.toLowerCase().includes(query)
    );

    setFiltered(results);
    setCurrentPage(1);
  };

  // --- Pagination Logic ---
const safeFiltered = Array.isArray(filtered) ? filtered : [];
const totalPages = Math.ceil(safeFiltered.length / itemsPerPage);
const startIndex = (currentPage - 1) * itemsPerPage;
const currentItems = safeFiltered.slice(startIndex, startIndex + itemsPerPage);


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
          className="border p-2 rounded w-full"
        />
        <button
          onClick={handleSearch}
          className="px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded"
        >
          Search
        </button>
      </div>

      {/* Scholarships Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {currentItems.map((scholarship) => (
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

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center mt-8 gap-2">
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
        </div>
      )}
    </div>
  );
};

export default AllScholarships;
