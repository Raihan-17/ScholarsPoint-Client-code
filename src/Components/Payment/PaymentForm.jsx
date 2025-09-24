// src/Pages/Payment/PaymentForm.jsx
import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { useContext, useState } from "react";
import axios from "axios";
// import { AuthContext } from "../provider/AuthProvider";
import { useLocation, useNavigate } from "react-router";
import toast from "react-hot-toast";
import Swal from "sweetalert2";
import { AuthContext } from "../../provider/AuthProvider";

const PaymentForm = () => {
  const stripe = useStripe();
  const elements = useElements();
  const { user } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();

  const scholarship = location.state; // comes from ScholarshipDetails
  const [processing, setProcessing] = useState(false);
  const [applied, setApplied] = useState(false);

  const [formData, setFormData] = useState({
    phone: "",
    photo: "",
    address: "",
    gender: "",
    degree: "",
    ssc: "",
    hsc: "",
    studyGap: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!stripe || !elements) return;
    setProcessing(true);

    try {
      // 1️⃣ Create PaymentIntent
      const { data } = await axios.post(
        `${import.meta.env.VITE_API_URL}/create-payment-intent`,
        { applicationFees: scholarship.applicationFees }
      );

      const card = elements.getElement(CardElement);
      const { paymentIntent, error } = await stripe.confirmCardPayment(
        data.clientSecret,
        {
          payment_method: {
            card,
            billing_details: {
              name: user?.displayName || "Anonymous",
              email: user?.email,
            },
          },
        }
      );

      if (error) {
        toast.error(error.message);
        setProcessing(false);
        return;
      }

      if (paymentIntent.status === "succeeded") {
        // 2️⃣ Save application in DB
        const application = {
          userId: user._id, // must be fetched from DB after login
          userName: user.displayName,
          userEmail: user.email,
          scholarshipId: scholarship.scholarshipId,
          scholarshipName: scholarship.scholarshipName,
          universityName: scholarship.universityName,
          scholarshipCategory: scholarship.scholarshipCategory,
          subjectCategory: scholarship.subjectCategory,
          applicationFees: scholarship.applicationFees,
          formData,
          appliedAt: new Date(),
        };

        await axios.post(`${import.meta.env.VITE_API_URL}/apply-scholarship`, application);
        setApplied(true);

         Swal.fire({
         title: "Success!",
         text: "Your application has been submitted successfully.",
         icon: "success",
         confirmButtonText: "OK",
       }).then(() => {
         navigate("/"); // redirect after closing alert
       });
      }
    } catch (err) {
      toast.error("Something went wrong with payment.");
      console.error(err);
    } finally {
      setProcessing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-xl mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-bold mb-4">Apply for {scholarship.scholarshipName}</h2>

      {/* Form Fields */}
      <input type="text" name="phone" placeholder="Phone Number" onChange={handleChange} className="border p-2 mb-3 w-full" required />
       <input
       type="file"
       name="photo"
       accept="image/*"
       onChange={async (e) => {
         const file = e.target.files[0];
         if (!file) return;
         const formDataImg = new FormData();
         formDataImg.append("image", file);
         try {
           const res = await fetch(
             `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_IMGBB_KEY}`,
             { method: "POST", body: formDataImg }
           );
           const data = await res.json();
           setFormData((prev) => ({ ...prev, photo: data.data.display_url }));
           toast.success("Photo uploaded successfully!");
         } catch (err) {
           toast.error("Photo upload failed");
         }
       }}
       className="border p-2 mb-3 w-full"
       required
     />
      <input type="text" name="address" placeholder="Address" onChange={handleChange} className="border p-2 mb-3 w-full" required />

      <select name="gender" onChange={handleChange} className="border p-2 mb-3 w-full" required>
        <option value="">Select Gender</option>
        <option value="male">Male</option>
        <option value="female">Female</option>
      </select>

      <select name="degree" onChange={handleChange} className="border p-2 mb-3 w-full" required>
        <option value="">Select Degree</option>
        <option value="Diploma">Diploma</option>
        <option value="Bachelor">Bachelor</option>
        <option value="Masters">Masters</option>
      </select>

      <input type="text" name="ssc" placeholder="SSC Result" onChange={handleChange} className="border p-2 mb-3 w-full" required />
      <input type="text" name="hsc" placeholder="HSC Result" onChange={handleChange} className="border p-2 mb-3 w-full" required />

      <select name="studyGap" onChange={handleChange} className="border p-2 mb-3 w-full">
        <option value="">Study Gap?</option>
        <option value="1 year">1 year</option>
        <option value="2 years">2 years</option>
        <option value="3+ years">3+ years</option>
      </select>

      {/* Stripe Card Element */}
      <div className="border p-3 mb-3 rounded">
        <CardElement />
      </div>

      <button
   type="submit"
   disabled={!stripe || processing || applied}
   className={`px-4 py-2 rounded text-white ${
     applied ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600"
   }`}
 >
   {applied ? "Applied" : processing ? "Processing..." : `Pay $${scholarship.applicationFees} & Apply`}
 </button>
    </form>
  );
};

export default PaymentForm;
