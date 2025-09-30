import React, { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { FaEye, FaEdit, FaTrash } from "react-icons/fa";

const ManageScholarships = () => {
  const [scholarships, setScholarships] = useState([]);
  const [editing, setEditing] = useState(null); // scholarship being edited
  const [form, setForm] = useState({});

  // ✅ Fetch all scholarships
const fetchScholarships = async () => {
  try {
    const res = await axios.get(`${import.meta.env.VITE_API_URL}/scholarships?limit=0`); 
    // pass limit=0 to fetch all without pagination
    setScholarships(res.data.scholarships); // ✅ fix: use res.data.scholarships
  } catch (err) {
    console.error(err);
  }
};


  useEffect(() => {
    fetchScholarships();
  }, []);

  // ✅ Handle delete
  const handleDelete = async (id) => {
    const confirm = await Swal.fire({
      title: "Delete Scholarship?",
      icon: "warning",
      showCancelButton: true,
    });
    if (!confirm.isConfirmed) return;

    try {
      await axios.delete(`${import.meta.env.VITE_API_URL}/scholarships/${id}`);
      Swal.fire("Deleted!", "Scholarship removed.", "success");
      fetchScholarships();
    } catch (err) {
      Swal.fire("Error", "Failed to delete", "error");
    }
  };

  // ✅ Handle edit open modal
  const handleEdit = (sch) => {
    setEditing(sch);
    setForm({ ...sch });
  };

// ✅ Handle edit submit
// const submitEdit = async () => {
//   try {
//     // Ensure numbers are sent correctly
//     const updatedData = {
//       ...form,
//       applicationFees: Number(form.applicationFees),
//       serviceCharge: Number(form.serviceCharge), // if you have this field
//     };

//     await axios.patch(
//       `${import.meta.env.VITE_API_URL}/scholarships/${editing._id}`,
//       updatedData
//     );

//     Swal.fire("Updated!", "Scholarship updated successfully.", "success");
//     setEditing(null);
//     fetchScholarships();
//   } catch (err) {
//     console.error("Update error:", err.response?.data || err.message);
//     Swal.fire("Error", "Failed to update scholarship", "error");
//   }
// };
const submitEdit = async () => {
  try {
    const { _id, ...rest } = form; // remove _id
    const updatedData = {
      ...rest,
      applicationFees: Number(form.applicationFees),
      serviceCharge: Number(form.serviceCharge) || 0,
    };

    await axios.patch(
      `${import.meta.env.VITE_API_URL}/scholarships/${editing._id.toString()}`,
      updatedData
    );

    Swal.fire("Updated!", "Scholarship updated successfully.", "success");
    setEditing(null);
    fetchScholarships();
  } catch (err) {
    console.error("Update error:", err.response?.data || err.message);
    Swal.fire("Error", "Failed to update scholarship", "error");
  }
};



  return (
    <div className="bg-white p-6 rounded shadow">
      <h2 className="text-xl font-bold mb-4">Manage Scholarships</h2>

      {scholarships.length === 0 ? (
        <p>No scholarships found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full table-auto">
            <thead>
              <tr className="text-left">
                <th className="px-4 py-2">Name</th>
                <th className="px-4 py-2">University</th>
                <th className="px-4 py-2">Subject</th>
                <th className="px-4 py-2">Degree</th>
                <th className="px-4 py-2">Fees</th>
                <th className="px-4 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {scholarships.map((s) => (
                <tr key={s._id} className="border-t">
                  <td className="px-4 py-2">{s.scholarshipName}</td>
                  <td className="px-4 py-2">{s.universityName}</td>
                  <td className="px-4 py-2">{s.subjectCategory}</td>
                  <td className="px-4 py-2">{s.degree}</td>
                  <td className="px-4 py-2">${s.applicationFees}</td>
                  <td className="px-4 py-2 flex gap-2">
                    <button
                      onClick={() =>
                        Swal.fire({
                          title: s.scholarshipName,
                          html: `
                            <p><b>University:</b> ${s.universityName}</p>
                            <p><b>Subject:</b> ${s.subjectCategory}</p>
                            <p><b>Degree:</b> ${s.degree}</p>
                            <p><b>Fees:</b> $${s.applicationFees}</p>
                          `,
                        })
                      }
                      className="p-2 bg-blue-500 text-white rounded"
                    >
                      <FaEye />
                    </button>
                    <button
                      onClick={() => handleEdit(s)}
                      className="p-2 bg-yellow-500 text-white rounded"
                    >
                      <FaEdit />
                    </button>
                    <button
                      onClick={() => handleDelete(s._id)}
                      className="p-2 bg-red-500 text-white rounded"
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* ✅ Edit Modal */}
      {editing && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
          <div className="bg-white p-6 rounded w-96">
            <h3 className="text-lg font-bold mb-4">Edit Scholarship</h3>
            <input
              className="input input-bordered w-full mb-2"
              placeholder="Scholarship Name"
              value={form.scholarshipName || ""}
              onChange={(e) => setForm({ ...form, scholarshipName: e.target.value })}
            />
            <input
              className="input input-bordered w-full mb-2"
              placeholder="University Name"
              value={form.universityName || ""}
              onChange={(e) => setForm({ ...form, universityName: e.target.value })}
            />
            <input
              className="input input-bordered w-full mb-2"
              placeholder="Subject Category"
              value={form.subjectCategory || ""}
              onChange={(e) => setForm({ ...form, subjectCategory: e.target.value })}
            />
            <input
              className="input input-bordered w-full mb-2"
              placeholder="Degree"
              value={form.degree || ""}
              onChange={(e) => setForm({ ...form, degree: e.target.value })}
            />
            <input
              type="number"
              className="input input-bordered w-full mb-4"
              placeholder="Application Fees"
              value={form.applicationFees || ""}
              onChange={(e) =>
                setForm({ ...form, applicationFees: Number(e.target.value) })
              }
            />

            <div className="flex justify-end gap-2">
              <button onClick={() => setEditing(null)} className="btn btn-sm">
                Cancel
              </button>
              <button onClick={submitEdit} className="btn btn-sm btn-primary">
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageScholarships;
