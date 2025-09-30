import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../../provider/AuthProvider";
import Swal from "sweetalert2";

const MyReviews = () => {
  const { user } = useContext(AuthContext);
  const [reviews, setReviews] = useState([]);
  console.log('User Access Token:', user.accessToken);

  const fetchReviews = async () => {
    if (!user?.email) return;
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/reviews/user?email=${user.email}`);
      setReviews(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, [user]);

  const handleDelete = async (id) => {
    const res = await Swal.fire({
      title: "Delete review?",
      showCancelButton: true
    });
    if (!res.isConfirmed) return;
    try {
      await axios.delete(`${import.meta.env.VITE_API_URL}/reviews/${id}`);
      Swal.fire("Deleted", "Your review was deleted", "success");
      fetchReviews();
    } catch (err) {
      Swal.fire("Error", "Failed to delete", "error");
    }
  };

  const handleEdit = async (rev) => {
    const { value } = await Swal.fire({
      title: "Edit review",
      html:
        `<input id="sw-rating" type="number" min="1" max="5" class="swal2-input" placeholder="Rating" value="${rev.rating || ''}">` +
        `<textarea id="sw-comment" class="swal2-textarea" placeholder="Comment">${rev.comment || ''}</textarea>`,
      preConfirm: () => {
        return {
          rating: Number(document.getElementById("sw-rating").value),
          comment: document.getElementById("sw-comment").value
        };
      }
    });

    if (!value) return;
    try {
     await axios.patch(`${import.meta.env.VITE_API_URL}/reviews/${rev._id}`, value);

      Swal.fire("Updated", "Review updated", "success");
      fetchReviews();
    } catch (err) {
      Swal.fire("Error", "Failed to update", "error");
    }
  };

  if (!user) return <div className="p-6">Please login to view your reviews.</div>;

  return (
    <div className="bg-white p-6 rounded shadow">
      <h2 className="text-xl font-bold mb-4">My Reviews</h2>
      {reviews.length === 0 ? (
        <p>No reviews yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full table-auto">
            <thead>
              <tr className="text-left">
                <th className="px-4 py-2">Scholarship</th>
                <th className="px-4 py-2">University</th>
                <th className="px-4 py-2">Comments</th>
                <th className="px-4 py-2">Date</th>
                <th className="px-4 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {reviews.map((r) => (
                <tr key={r._id} className="border-t">
                  <td className="px-4 py-2">{r.scholarshipName}</td>
                  <td className="px-4 py-2">{r.universityName}</td>
                  <td className="px-4 py-2">{r.comment}</td>
                  <td className="px-4 py-2">{new Date(r.reviewDate).toLocaleDateString()}</td>
                  <td className="px-4 py-2">
                    <button onClick={() => handleEdit(r)} className="px-2 py-1 bg-yellow-500 text-white rounded text-sm mr-2">Edit</button>
                    <button onClick={() => handleDelete(r._id)} className="px-2 py-1 bg-red-500 text-white rounded text-sm">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default MyReviews;
