import React, { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";

const AllReviews = () => {
  const [reviews, setReviews] = useState([]);

  // ✅ Fetch all reviews
  const fetchReviews = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/reviews`);
      setReviews(res.data || []);
    } catch (err) {
      console.error("Failed to load reviews:", err);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  // ✅ Delete review
  const handleDelete = async (id) => {
    const confirm = await Swal.fire({
      title: "Delete this review?",
      text: "This action cannot be undone",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it",
    });

    if (!confirm.isConfirmed) return;

    try {
      await axios.delete(`${import.meta.env.VITE_API_URL}/reviews/${id}`);
      Swal.fire("Deleted!", "Review removed successfully", "success");
      fetchReviews();
    } catch (err) {
      Swal.fire("Error", "Failed to delete review", "error");
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-blue-900">📋 All Reviews</h2>
      {reviews.length === 0 ? (
        <p>No reviews yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {reviews.map((r) => (
            <div
              key={r._id}
              className="bg-white shadow rounded-xl p-5 flex flex-col justify-between border hover:shadow-lg transition"
            >
              <div>
                <h3 className="text-lg font-semibold text-blue-800">
                  {r.universityName}
                </h3>
                <p className="text-sm text-gray-600 mb-2">
                  Subject: {r.subjectCategory || "N/A"}
                </p>
                <div className="flex items-center mb-3">
                  <img
                    src={r.reviewerImage || "https://i.ibb.co/2FsfXqM/avatar.png"}
                    alt={r.reviewerName}
                    className="w-10 h-10 rounded-full mr-3"
                  />
                  <div>
                    <p className="font-medium">{r.reviewerName}</p>
                    <p className="text-xs text-gray-500">
                      {new Date(r.reviewDate).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <p className="text-yellow-600 font-bold mb-2">
                  ⭐ {r.rating}/5
                </p>
                <p className="text-gray-700">{r.comment}</p>
              </div>

              <button
                onClick={() => handleDelete(r._id)}
                className="mt-4 px-3 py-2 bg-red-600 text-white rounded hover:bg-red-700 text-sm"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AllReviews;
