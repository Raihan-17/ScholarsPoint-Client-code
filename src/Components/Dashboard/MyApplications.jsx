import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../../provider/AuthProvider";
import Swal from "sweetalert2";

const MyApplications = () => {
  const { user } = useContext(AuthContext);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchApps = async () => {
    if (!user?.email) return;
    setLoading(true);
    try {
      // ✅ fixed API endpoint
      const res = await axios.get(
        `${import.meta.env.VITE_API_URL}/my-applications/${user.email}`
      );
      setApplications(res.data || []);
    } catch (err) {
      console.error("Error fetching apps:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApps();
  }, [user?.email]);

  const handleDetails = (app) => {
    window.location.href = `/scholarships/${app.scholarshipId}`;
  };

  const handleCancel = async (app) => {
    const confirmed = await Swal.fire({
      title: "Cancel application?",
      text: "Are you sure you want to cancel this application?",
      icon: "warning",
      showCancelButton: true,
    });
    if (!confirmed.isConfirmed) return;

    try {
      // ✅ updated API
      await axios.delete(
        `${import.meta.env.VITE_API_URL}/applications/${app._id}`
      );
      Swal.fire("Cancelled", "Application cancelled", "success");
      fetchApps();
    } catch (err) {
      Swal.fire("Error", "Failed to cancel", "error");
    }
  };

  const handleEdit = async (app) => {
    if (app.status && app.status !== "pending") {
      Swal.fire(
        "Cannot edit",
        "You cannot edit application once it is processing.",
        "info"
      );
      return;
    }

    const { value: formValues } = await Swal.fire({
      title: "Edit Application",
      html:
        `<input id="swal-phone" class="swal2-input" placeholder="Phone" value="${
          app.formData?.phone || ""
        }">` +
        `<input id="swal-address" class="swal2-input" placeholder="Address" value="${
          app.formData?.address || ""
        }">` +
        `<input id="swal-degree" class="swal2-input" placeholder="Degree" value="${
          app.formData?.degree || ""
        }">` +
        `<input id="swal-ssc" class="swal2-input" placeholder="SSC Result" value="${
          app.formData?.ssc || ""
        }">` +
        `<input id="swal-hsc" class="swal2-input" placeholder="HSC Result" value="${
          app.formData?.hsc || ""
        }">` +
        `<input id="swal-studyGap" class="swal2-input" placeholder="Study gap (optional)" value="${
          app.formData?.studyGap || ""
        }">`,
      focusConfirm: false,
      preConfirm: () => {
        return {
          phone: document.getElementById("swal-phone").value,
          address: document.getElementById("swal-address").value,
          degree: document.getElementById("swal-degree").value,
          ssc: document.getElementById("swal-ssc").value,
          hsc: document.getElementById("swal-hsc").value,
          studyGap: document.getElementById("swal-studyGap").value,
        };
      },
    });

    if (!formValues) return;

    try {
      // ✅ changed to PATCH + correct API
      await axios.patch(
        `${import.meta.env.VITE_API_URL}/applications/${app._id}`,
        formValues
      );
      Swal.fire("Updated", "Application updated", "success");
      fetchApps();
    } catch (err) {
      Swal.fire("Error", "Failed to update", "error");
    }
  };

  const handleAddReview = async (app) => {
    const { value } = await Swal.fire({
      title: `Add review for ${app.scholarshipName}`,
      html:
        `<input id="swal-rating" type="number" min="1" max="5" class="swal2-input" placeholder="Rating 1-5">` +
        `<textarea id="swal-comment" class="swal2-textarea" placeholder="Your comment"></textarea>`,
      preConfirm: () => {
        return {
          rating: Number(document.getElementById("swal-rating").value),
          comment: document.getElementById("swal-comment").value,
        };
      },
    });

    if (!value) return;

    const reviewObj = {
      scholarshipId: app.scholarshipId,
      scholarshipName: app.scholarshipName,
      universityName: app.universityName,
      reviewerName: user.displayName || user.email,
      reviewerImage: user.photoURL || null,
      reviewerEmail: user.email, // ✅ consistent
      rating: value.rating,
      comment: value.comment,
    };

    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/reviews`, reviewObj);
      Swal.fire("Thanks!", "Review submitted", "success");
    } catch (err) {
      Swal.fire("Error", "Failed to submit review", "error");
    }
  };

  if (loading) return <div className="p-6">Loading...</div>;

  return (
    <div className="bg-white p-6 rounded shadow">
      <h2 className="text-xl font-bold mb-4">My Applications</h2>

      {applications.length === 0 ? (
        <p>No applications yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full table-auto">
            <thead>
              <tr className="text-left">
                <th className="px-4 py-2">University</th>
                <th className="px-4 py-2">Address</th>
                <th className="px-4 py-2">Subject</th>
                <th className="px-4 py-2">Degree</th>
                <th className="px-4 py-2">Fees</th>
                <th className="px-4 py-2">Service</th>
                <th className="px-4 py-2">Status</th>
                <th className="px-4 py-2">Feedback</th>
                <th className="px-4 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {applications.map((app) => (
                <tr key={app._id} className="border-t">
                  <td className="px-4 py-2">{app.universityName}</td>
                  <td className="px-4 py-2">
                    {app.universityAddress ||
                      `${app.city || ""}, ${app.country || ""}`}
                  </td>
                  <td className="px-4 py-2">{app.subjectCategory}</td>
                  <td className="px-4 py-2">
                    {app.formData?.degree || app.appliedDegree || "N/A"}
                  </td>
                  <td className="px-4 py-2">${app.applicationFees}</td>
                  <td className="px-4 py-2">${app.serviceCharge || 0}</td>
                  <td className="px-4 py-2">{app.status || "pending"}</td>
                  <td className="px-4 py-2">{app.feedback || "-"}</td>
                  <td className="px-4 py-2 space-x-2">
 
                    <button
                      onClick={() => handleEdit(app)}
                      className="px-2 py-1 bg-yellow-500 text-white rounded text-sm"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleCancel(app)}
                      className="px-2 py-1 my-2 bg-red-500 text-white rounded text-sm"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => handleAddReview(app)}
                      className="px-2 py-1 bg-green-600 text-white rounded text-sm"
                    >
                      Add Review
                    </button>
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

export default MyApplications;
