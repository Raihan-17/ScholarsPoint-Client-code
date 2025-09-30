import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import axiosSecure from "../../utils/axiosSecure"; // <-- use secure axios

export default function AllApplications() {
  const [applications, setApplications] = useState([]);
  const [selected, setSelected] = useState(null); // details modal
  const [feedbackTarget, setFeedbackTarget] = useState(null);
  const [feedback, setFeedback] = useState("");
  const [sortOption, setSortOption] = useState("latest"); // ✅ sorting state

  // ✅ Fetch applications (with JWT)
  const fetchApplications = async () => {
    try {
      const res = await axiosSecure.get("/applied");
      setApplications(res.data);
    } catch (err) {
      console.error("Fetch error:", err);
      Swal.fire("Error", "Failed to fetch applications", "error");
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  // ✅ Sorting logic
  const sortedApplications = [...applications].sort((a, b) => {
    if (sortOption === "latest") {
      return new Date(b.appliedAt) - new Date(a.appliedAt); // latest applied first
    }
    if (sortOption === "oldest") {
      return new Date(a.appliedAt) - new Date(b.appliedAt); // oldest applied first
    }
    if (sortOption === "deadlineSoon") {
      return new Date(a.deadline) - new Date(b.deadline); // earliest deadline first
    }
    if (sortOption === "deadlineLate") {
      return new Date(b.deadline) - new Date(a.deadline); // latest deadline first
    }
    return 0;
  });

  // ✅ Cancel application
  const handleCancel = async (id) => {
    const confirm = await Swal.fire({
      title: "Cancel Application?",
      text: "This action cannot be undone",
      icon: "warning",
      showCancelButton: true,
    });
    if (!confirm.isConfirmed) return;

    try {
      await axiosSecure.delete(`/applications/${id}`);
      Swal.fire("Canceled", "Application has been canceled", "success");
      fetchApplications();
    } catch (err) {
      Swal.fire("Error", "Failed to cancel application", "error");
    }
  };

  // ✅ Submit feedback
  const submitFeedback = async () => {
    if (!feedbackTarget) return;
    try {
      await axiosSecure.patch(`/applications/${feedbackTarget._id}`, {
        feedback,
      });
      Swal.fire("Success", "Feedback submitted", "success");
      setFeedback("");
      setFeedbackTarget(null);
      fetchApplications();
    } catch (err) {
      Swal.fire("Error", "Failed to submit feedback", "error");
    }
  };

  // ✅ Update status
  const handleStatusChange = async (id, newStatus) => {
    try {
      await axiosSecure.patch(`/applications/${id}`, { status: newStatus });
      Swal.fire("Updated!", `Status changed to ${newStatus}`, "success");
      fetchApplications();
    } catch (err) {
      Swal.fire("Error", "Failed to update status", "error");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4 text-center">All Applied Scholarships</h1>

      {/* ✅ Sorting Dropdown */}
      <div className="flex justify-center mb-6">
        <select
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
          className="border rounded px-4 py-2 shadow-sm"
        >
          <option value="latest">Applied Date: Latest First</option>
          <option value="oldest">Applied Date: Oldest First</option>
          <option value="deadlineSoon">Deadline: Soonest First</option>
          <option value="deadlineLate">Deadline: Latest First</option>
        </select>
      </div>

      <div className="overflow-x-auto">
        <table className="table w-full border">
          <thead>
            <tr className="bg-gray-100">
              <th>Scholarship</th>
              <th>University</th>
              <th>Applicant</th>
              <th>Status</th>
              <th>Applied At</th>
              <th>Deadline</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {sortedApplications.map((app) => (
              <tr key={app._id}>
                <td>{app.scholarshipName}</td>
                <td>{app.universityName}</td>
                <td>{app.userName}</td>
                <td>
                  <select
                    value={app.status}
                    onChange={(e) =>
                      handleStatusChange(app._id, e.target.value)
                    }
                    className="border px-2 py-1 rounded"
                  >
                    <option value="pending">Pending</option>
                    <option value="processing">Processing</option>
                    <option value="completed">Completed</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </td>
                <td>{new Date(app.appliedAt).toLocaleDateString()}</td>
                <td>
                  {app.deadline
                    ? new Date(app.deadline).toLocaleDateString()
                    : "N/A"}
                </td>
                <td className="flex gap-2">
                  <button
                    className="px-2 py-1 bg-indigo-500 text-white rounded"
                    onClick={() => setSelected(app)}
                  >
                    Details
                  </button>
                  <button
                    className="px-2 py-1 bg-yellow-500 text-white rounded"
                    onClick={() => setFeedbackTarget(app)}
                  >
                    Feedback
                  </button>
                  <button
                    className="px-2 py-1 bg-red-500 text-white rounded"
                    onClick={() => handleCancel(app._id)}
                  >
                    Cancel
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Details Modal */}
      {selected && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white rounded p-6 w-96">
            <h2 className="text-xl font-bold mb-4">Application Details</h2>
            <p>
              <strong>University:</strong> {selected.universityName}
            </p>
            <p>
              <strong>Degree:</strong> {selected.formData?.degree}
            </p>
            <p>
              <strong>Category:</strong> {selected.scholarshipCategory}
            </p>
            <p>
              <strong>Applicant:</strong> {selected.userName}
            </p>
            <p>
              <strong>Email:</strong> {selected.userEmail}
            </p>
            <button
              className="mt-4 px-4 py-2 bg-gray-500 text-white rounded"
              onClick={() => setSelected(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Feedback Modal */}
      {feedbackTarget && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white rounded p-6 w-96">
            <h2 className="text-xl font-bold mb-4">Give Feedback</h2>
            <textarea
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              className="w-full border p-2 rounded mb-4"
              placeholder="Enter feedback..."
            />
            <div className="flex gap-2">
              <button
                className="px-4 py-2 bg-blue-600 text-white rounded"
                onClick={submitFeedback}
              >
                Submit
              </button>
              <button
                className="px-4 py-2 bg-gray-500 text-white rounded"
                onClick={() => setFeedbackTarget(null)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
