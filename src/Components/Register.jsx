import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router";
import { AuthContext } from "../provider/AuthProvider";
import axios from "axios";
import toast from "react-hot-toast";

const Register = () => {
  const { createUser, setUser, updateUser } = useContext(AuthContext);
  const [nameError, setNameError] = useState("");
  const [passwordError, setPasswordError] = useState("");
   const [uploading, setUploading] = useState(false);
   const [photoUrl, setPhotoUrl] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    // const photo = form.photo.value;
    const email = form.email.value;
    const password = form.password.value;

    // --- Validation ---
    if (name.length < 5) {
      setNameError("Name should be more than 5 characters");
      return;
    } else setNameError("");

    if (password.length < 6) {
      setPasswordError("Password must be at least 6 characters long.");
      return;
    }
    if (!/[A-Z]/.test(password)) {
      setPasswordError("Password must include at least one uppercase letter.");
      return;
    }
    if (!/[a-z]/.test(password)) {
      setPasswordError("Password must include at least one lowercase letter.");
      return;
    }
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
      setPasswordError("Password must include at least one special character.");
      return;
    } else setPasswordError("");

    try {
      // ✅ Create Firebase User
      const result = await createUser(email, password);
      const user = result.user;

      // ✅ Update Firebase Profile
      await updateUser({ displayName: name, photoURL: photoUrl });

      // ✅ Set React Context
     setUser({ ...user, displayName: name, photoURL: photoUrl });

      // ✅ Save to Backend with default role = "user"
      await axios.post(`${import.meta.env.VITE_API_URL}/users`, {
        name,
        email,
         photo: photoUrl,
        role: "user",
      });

      toast.success("Account created successfully!");
      form.reset();

      navigate("/");
    } catch (error) {
      toast.error(error.message || "Registration failed");
    }
  };

   const handlePhotoUpload = async (e) => {
   const file = e.target.files[0];
   if (!file) return;
   setUploading(true);
   const formData = new FormData();
   formData.append("image", file);

   try {
     const res = await fetch(
       `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_IMGBB_KEY}`,
       { method: "POST", body: formData }
     );
     const data = await res.json();
     setPhotoUrl(data.data.display_url);
     toast.success("Photo uploaded successfully!");
   } catch (err) {
     toast.error("Photo upload failed");
   } finally {
     setUploading(false);
   }
 };

  return (
    <div className="flex justify-center min-h-screen items-center">
      <div className="card bg-slate-100 w-full max-w-sm shadow-2xl py-5">
        <h2 className="font-semibold text-2xl text-center text-cyan-800">
          Register your account
        </h2>
        <form onSubmit={handleRegister} className="card-body">
          <fieldset className="fieldset">
            <label className="label">Name</label>
            <input name="name" type="text" className="input" required />
            {nameError && <p className="text-xs text-error">{nameError}</p>}

           <label className="label">Profile Photo</label>
           <input
             type="file"
             accept="image/*"
             onChange={handlePhotoUpload}
             className="file-input file-input-bordered w-full"
             required
           />
           {uploading && <p className="text-xs text-blue-600">Uploading...</p>}
           {photoUrl && (
             <img
               src={photoUrl}
               alt="Uploaded Preview"
               className="w-16 h-16 rounded-full mt-2"
             />
           )}

            <label className="label">Email</label>
            <input name="email" type="email" className="input" required />

            <label className="label">Password</label>
            <input name="password" type="password" className="input" required />
            {passwordError && <p className="text-xs text-error">{passwordError}</p>}

                       <button
             type="submit"
             disabled={!photoUrl || uploading}
             className="btn btn-neutral mt-4"
           >
             {uploading ? "Uploading Photo..." : "Register"}
           </button>
            <p className="font-semibold text-center pt-5">
              Already Have An Account?{" "}
              <Link className="text-secondary" to="/auth/login">
                Login
              </Link>
            </p>
          </fieldset>
        </form>
      </div>
    </div>
  );
};

export default Register;
