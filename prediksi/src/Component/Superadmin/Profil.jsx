import React, { useEffect, useState } from "react";
import { auth, db } from "../../firebase";
import { onAuthStateChanged, sendPasswordResetEmail } from "firebase/auth";
import { collection, query, where, getDocs } from "firebase/firestore";

const Profil = () => {
  const [userProfile, setUserProfile] = useState(null);
  const [status, setStatus] = useState("");

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        const q = query(collection(db, "users"), where("email", "==", user.email));
        const querySnapshot = await getDocs(q);
        if (!querySnapshot.empty) {
          const data = querySnapshot.docs[0].data();
          setUserProfile({
            name: data.name,
            email: user.email,
            role: data.role || "pengguna",
          });
        }
      }
    });

    return () => unsubscribe();
  }, []);

  const handleResetPassword = async () => {
    if (userProfile && userProfile.email) {
      try {
        await sendPasswordResetEmail(auth, userProfile.email);
        setStatus("Email reset password telah dikirim.");
      } catch (error) {
        setStatus("Gagal mengirim email reset password.");
        console.error(error);
      }
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6 bg-white rounded-xl shadow-md mt-10">
      <h2 className="text-2xl font-bold text-green-600 mb-6">Profil Pengguna</h2>
      {userProfile ? (
        <div className="space-y-4">
          <div>
            <strong className="block text-gray-600">Nama:</strong>
            <span>{userProfile.name}</span>
          </div>
          <div>
            <strong className="block text-gray-600">Email:</strong>
            <span>{userProfile.email}</span>
          </div>
          <div>
            <strong className="block text-gray-600">Role:</strong>
            <span>{userProfile.role}</span>
          </div>

          {status && <p className="text-sm text-blue-600 mt-2">{status}</p>}
        </div>
      ) : (
        <p>Memuat data profil...</p>
      )}
    </div>
  );
};

export default Profil;
