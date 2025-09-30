import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../../provider/AuthProvider";

const MyProfile = () => {
  const { user } = useContext(AuthContext);
  const [userData, setUserData] = useState(null);

  // console.log('User Access Token:', user.accessToken);

  useEffect(() => {
    if (!user?.email) return;
    const fetchUser = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_URL}/users/${user.email}`,{
          headers: {
            Authorization: `Bearer ${user.accessToken}`
          }
        });
        setUserData(res.data);
      } catch (err) {
        console.error("Failed to fetch user:", err);
      }
    };
    fetchUser();
  }, [user]);

  if (!user) return <div className="p-6">Please login to view profile.</div>;

  return (
    <div className="bg-white p-6 rounded shadow max-w-2xl mx-auto">
      <div className="flex items-center gap-4">
        <img src={userData?.photo || user.photoURL || "https://i.ibb.co/s3H1Ff8/default-avatar.png"} alt="avatar" className="w-20 h-20 rounded-full" />
        <div>
          <h2 className="text-xl font-bold">{userData?.name || user.displayName || "User"}</h2>
          <p className="text-sm text-gray-600">{user.email}</p>
          <p className="mt-2">
            <strong>Role:</strong> {userData?.role || "user"}
          </p>
        </div>
      </div>

      {/* optional extra info */}
      <div className="mt-6">
        <h3 className="font-semibold">About</h3>
        <p className="text-sm text-gray-600">This is your profile area. You can add more fields later.</p>
      </div>
    </div>
  );
};

export default MyProfile;
