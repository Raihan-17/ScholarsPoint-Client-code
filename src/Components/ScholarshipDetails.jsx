// src/Pages/Scholarships/ScholarshipDetails.jsx
import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router";
// import { AuthContext } from "../../provider/AuthProvider";
import { AuthContext } from "../provider/AuthProvider";

const ScholarshipDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  const [scholarship, setScholarship] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
    const [alreadyApplied, setAlreadyApplied] = useState(false);

  useEffect(() => {
    if (user) {
      axios
        .get(`${import.meta.env.VITE_API_URL}/applied-check?scholarshipId=${id}&email=${user.email}`)
        .then(res => setAlreadyApplied(res.data.applied))
        .catch(() => setAlreadyApplied(false));
    }
  }, [user, id]);


  useEffect(() => {
    const fetchDetail = async () => {
      try {
        const [schRes, revRes] = await Promise.all([
          axios.get(`${import.meta.env.VITE_API_URL}/scholarships/${id}`),
          // backend reviews endpoint (create later). If not present it'll fail — we handle it.
          axios.get(`${import.meta.env.VITE_API_URL}/reviews?scholarshipId=${id}`).catch(() => ({ data: [] })),
        ]);
        setScholarship(schRes.data);
        setReviews(revRes.data || []);
      } catch (error) {
        console.error("Failed to fetch scholarship details:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchDetail();
  }, [id]);

  if (loading) return <div className="p-6">Loading...</div>;
  if (!scholarship) return <div className="p-6">Scholarship not found</div>;

  const handleApply = () => {
    // if you want to protect apply route, navigate to private apply route
    // you'll implement Apply page later; for now we navigate to /apply/:id
    if (!user) {
      // redirect to login and after login redirect back
      navigate("/auth/login", { state: `/scholarships/${id}` });
      return;
    }
       navigate(`/payment/${id}`, {
     state: {
       scholarshipId: scholarship._id,
       scholarshipName: scholarship.scholarshipName,
       universityName: scholarship.universityName,
       applicationFees: scholarship.applicationFees, // in dollars
       scholarshipCategory: scholarship.scholarshipCategory,
       subjectCategory: scholarship.subjectCategory,
     },
   });
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <div className="bg-white rounded-xl shadow p-6">
        <div className="flex flex-col md:flex-row gap-6">
          <img src={scholarship.universityImage} alt={scholarship.universityName} className="w-full md:w-1/3 h-48 object-cover rounded" />
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-blue-900">{scholarship.scholarshipName}</h1>
            <p className="text-gray-600">{scholarship.universityName} — {scholarship.city}, {scholarship.country}</p>
            <p className="mt-3 text-sm text-gray-700">{scholarship.description || "No description provided."}</p>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <div><strong>Category:</strong> {scholarship.scholarshipCategory}</div>
              <div><strong>Subject:</strong> {scholarship.subjectCategory}</div>
              <div><strong>Degree:</strong> {scholarship.degree}</div>
              <div><strong>Stipend:</strong> {scholarship.stipend || "N/A"}</div>
              <div><strong>Application Fees:</strong> ${scholarship.applicationFees}</div>
              <div><strong>Service Charge:</strong> ${scholarship.serviceCharge}</div>
              <div><strong>Deadline:</strong> {new Date(scholarship.deadline).toLocaleDateString()}</div>
              <div><strong>Posted:</strong> {new Date(scholarship.postDate || scholarship.createdAt || Date.now()).toLocaleDateString()}</div>
            </div>

            <div className="mt-6 flex gap-3">

              <button  onClick={handleApply}
  disabled={alreadyApplied}
   className={`px-4 py-2 rounded text-white ${
     alreadyApplied ? "bg-gray-400 cursor-not-allowed" : "bg-gradient-to-r from-green-500 to-green-700"
   }`}
 >
   {alreadyApplied ? "Already Applied" : "Apply Scholarship"}
 </button>

              <button onClick={() => navigate(-1)} className="px-4 py-2 bg-gray-100 rounded">Back</button>
            </div>
          </div>
        </div>

        {/* Reviews */}
        <div className="mt-8">
          <h3 className="text-xl font-semibold mb-4">Reviews</h3>

          {reviews.length === 0 ? (
            <p className="text-sm text-gray-500">No reviews yet.</p>
          ) : (
            <div className="flex gap-4 overflow-x-auto pb-4">
              {reviews.map((r) => (
                <div key={r._id} className="min-w-[280px] bg-gray-50 p-4 rounded-lg shadow-sm">
                  <div className="flex items-center gap-3 mb-2">
                    <img src={r.reviewerImage || "https://i.ibb.co/s3H1Ff8/default-avatar.png"} alt={r.reviewerName} className="w-10 h-10 rounded-full" />
                    <div>
                      <div className="font-medium">{r.reviewerName}</div>
                      <div className="text-xs text-gray-500">{new Date(r.reviewDate).toLocaleDateString()}</div>
                    </div>
                  </div>
                  <div className="text-sm mb-2">Rating: <strong>{r.rating}</strong></div>
                  <div className="text-sm text-gray-700">{r.comment}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ScholarshipDetails;
