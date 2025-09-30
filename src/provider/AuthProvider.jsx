import React, { createContext, useEffect, useState } from "react";
import app from "../firebase/firebase.config";
import axios from "axios";
import {
  createUserWithEmailAndPassword,
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from "firebase/auth";

const auth = getAuth(app);
export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [userRole, setUserRole] = useState("user");

  // ✅ Create user with automatic role assignment
  const createUser = async (email, password, userData) => {
    setLoading(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      
      if (userData) {
        await updateProfile(auth.currentUser, {
          displayName: userData.name,
          photoURL: userData.photoURL || null
        });
      }

      // Auto-assign roles for special emails
      let role = "user";
      if (email === "moderator@gmail.com") role = "moderator";
      if (email === "admin@gmail.com") role = "admin";

      const userInfo = {
        name: userData?.name || email.split('@')[0],
        email: email,
        photo: userData?.photoURL || null,
        role: role
      };

      await axios.post(`${import.meta.env.VITE_API_URL}/users`, userInfo);
      return userCredential;
    } catch (error) {
      console.error("User creation error:", error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // ✅ Sign in user
  const signIn = (email, password) => {
    setLoading(true);
    return signInWithEmailAndPassword(auth, email, password);
  };

  // ✅ Logout user
  const logOut = () => {
    localStorage.removeItem("access-token");
    return signOut(auth);
  };

  // ✅ Update user profile
  const updateUser = (updatedData) => {
    return updateProfile(auth.currentUser, updatedData);
  };

  // ✅ Fetch user role from backend
  const fetchUserRole = async (email) => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_API_URL}/users/${email}`);
      return response.data?.role || "user";
    } catch (error) {
      console.error("Error fetching user role:", error);
      return "user";
    }
  };

  // ✅ Main authentication state listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setLoading(true);
      
      if (currentUser) {
        setUser(currentUser);
        
        try {
          // 1. First, get or create user in backend to ensure role is set
          const userInfo = {
            name: currentUser.displayName || currentUser.email.split('@')[0],
            email: currentUser.email,
            photo: currentUser.photoURL || null,
            role: currentUser.email === "moderator@gmail.com" ? "moderator" : 
                  currentUser.email === "admin@gmail.com" ? "admin" : "user"
          };

          await axios.post(`${import.meta.env.VITE_API_URL}/users`, userInfo);
          
          // 2. Generate JWT token
          const jwtResponse = await axios.post(`${import.meta.env.VITE_API_URL}/jwt`, {
            email: currentUser.email
          });
          
          localStorage.setItem("access-token", jwtResponse.data.token);
          
          // 3. Fetch final role from backend
          const role = await fetchUserRole(currentUser.email);
          setUserRole(role);
          
          console.log("✅ User authenticated:", currentUser.email, "Role:", role);
        } catch (error) {
          console.error("Auth setup error:", error);
          localStorage.removeItem("access-token");
        }
      } else {
        setUser(null);
        setUserRole("user");
        localStorage.removeItem("access-token");
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const authData = {
    user,
    userRole,
    setUser,
    createUser,
    logOut,
    signIn,
    loading,
    setLoading,
    updateUser,
  };

  return (
    <AuthContext.Provider value={authData}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;      