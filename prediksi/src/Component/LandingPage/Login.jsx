import React, { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../../firebase";
import { useNavigate } from "react-router-dom";
import { collection, query, where, getDocs } from "firebase/firestore";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      const usersRef = collection(db, "users");
      const q = query(usersRef, where("email", "==", email));
      const querySnapshot = await getDocs(q);

      if (!querySnapshot.empty) {
        const userData = querySnapshot.docs[0].data();
        const role = userData.role;

        alert(`Login berhasil sebagai ${role.charAt(0).toUpperCase() + role.slice(1)}!`);
        if (role === "pengguna") {
          navigate("/TampilanPetani");
        } else if (role === "petugas") {
          navigate("/dashboard");
        }
      } else {
        alert("Data pengguna tidak ditemukan di Firestore.");
      }
    } catch (error) {
      alert("Login gagal: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#9FD198] p-6 rounded-[40px]">
      {/* Form Login dengan Gambar di Atas */}
      <div className="w-full max-w-sm mt-6">
        {/* Gambar di atas form */}
        <div className="w-full mb-6">
          <img
            src="/sayur.jpeg"
            alt="Sayur"
            className="w-full h-auto object-cover rounded-t-[40px]"
          />
        </div>

        <h2 className="text-center text-4xl font-semibold text-[#4A7C59] mb-8">
          Login
        </h2>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-[#4A7C59] mb-1">
              Username
            </label>
            <input
              type="email"
              id="email"
              className="w-full px-4 py-3 rounded-xl bg-white border-none focus:ring-2 focus:ring-green-600"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="email@gmail.com"
              required
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-[#4A7C59] mb-1">
              Password
            </label>
            <input
              type="password"
              id="password"
              className="w-full px-4 py-3 rounded-xl bg-white border-none focus:ring-2 focus:ring-green-600"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="********"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-[#4A7C59] text-white font-semibold rounded-xl hover:bg-green-700 transition"
          >
            {loading ? "Memproses..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
