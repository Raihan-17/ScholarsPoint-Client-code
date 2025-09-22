import React, { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import Swal from "sweetalert2";
import { AuthContext } from "../../provider/AuthProvider";

const AddScholarship = () => {
  const { user } = useContext(AuthContext);
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, reset } = useForm();

  const imgbbApiKey = import.meta.env.VITE_IMGBB_KEY;

  const onSubmit = async (data) => {
    try {
      setLoading(true);

      // ✅ 1. Upload image to imgbb
      const formData = new FormData();
      formData.append("image", data.image[0]);
      const imgRes = await axios.post(
        `https://api.imgbb.com/1/upload?key=${imgbbApiKey}`,
        formData
      );
      const imageUrl = imgRes.data.data.display_url;

      // ✅ 2. Build scholarship object
      const scholarshipData = {
        scholarshipName: data.scholarshipName,
        universityName: data.universityName,
        universityImage: imageUrl,
        country: data.country,
        city: data.city,
        worldRank: parseInt(data.worldRank),
        subjectCategory: data.subjectCategory,
        scholarshipCategory: data.scholarshipCategory,
        degree: data.degree,
        tuitionFees: data.tuitionFees || null,
        applicationFees: parseFloat(data.applicationFees),
        serviceCharge: parseFloat(data.serviceCharge),
        deadline: data.deadline,
        postDate: new Date().toISOString(),
        postedBy: user?.email || "anonymous",
      };

      // ✅ 3. Send to backend
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/scholarships`,
        scholarshipData
      );

      if (res.data.insertedId) {
        Swal.fire("✅ Success!", "Scholarship added successfully!", "success");
        reset();
      }
    } catch (error) {
      console.error(error);
      Swal.fire("❌ Error", "Failed to add scholarship!", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-blue-900">
        Add New Scholarship
      </h2>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {/* Scholarship Name */}
        <input
          type="text"
          placeholder="Scholarship Name"
          {...register("scholarshipName", { required: true })}
          className="border p-3 rounded-lg"
        />

        {/* University Name */}
        <input
          type="text"
          placeholder="University Name"
          {...register("universityName", { required: true })}
          className="border p-3 rounded-lg"
        />

        {/* University Image */}
        <input
          type="file"
          accept="image/*"
          {...register("image", { required: true })}
          className="border p-3 rounded-lg"
        />

        {/* Country */}
        <input
          type="text"
          placeholder="University Country"
          {...register("country", { required: true })}
          className="border p-3 rounded-lg"
        />

        {/* City */}
        <input
          type="text"
          placeholder="University City"
          {...register("city", { required: true })}
          className="border p-3 rounded-lg"
        />

        {/* World Rank */}
        <input
          type="number"
          placeholder="World Rank"
          {...register("worldRank", { required: true })}
          className="border p-3 rounded-lg"
        />

        {/* Subject Category */}
        <select {...register("subjectCategory")} className="border p-3 rounded-lg">
          <option value="Agriculture">Agriculture</option>
          <option value="Engineering">Engineering</option>
          <option value="Doctor">Doctor</option>
        </select>

        {/* Scholarship Category */}
        <select {...register("scholarshipCategory")} className="border p-3 rounded-lg">
          <option value="Full fund">Full fund</option>
          <option value="Partial">Partial</option>
          <option value="Self-fund">Self-fund</option>
        </select>

        {/* Degree */}
        <select {...register("degree")} className="border p-3 rounded-lg">
          <option value="Diploma">Diploma</option>
          <option value="Bachelor">Bachelor</option>
          <option value="Masters">Masters</option>
        </select>

        {/* Tuition Fees (optional) */}
        <input
          type="number"
          placeholder="Tuition Fees (optional)"
          {...register("tuitionFees")}
          className="border p-3 rounded-lg"
        />

        {/* Application Fees */}
        <input
          type="number"
          step="0.01"
          placeholder="Application Fees"
          {...register("applicationFees", { required: true })}
          className="border p-3 rounded-lg"
        />

        {/* Service Charge */}
        <input
          type="number"
          step="0.01"
          placeholder="Service Charge"
          {...register("serviceCharge", { required: true })}
          className="border p-3 rounded-lg"
        />

        {/* Deadline */}
        <input
          type="date"
          {...register("deadline", { required: true })}
          className="border p-3 rounded-lg"
        />

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="col-span-1 md:col-span-2 bg-gradient-to-r from-blue-600 to-blue-800 text-white py-3 rounded-lg hover:from-blue-700 hover:to-blue-900 transition"
        >
          {loading ? "Adding..." : "Add Scholarship"}
        </button>
      </form>
    </div>
  );
};

export default AddScholarship;
