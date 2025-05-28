import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaSignOutAlt } from 'react-icons/fa';
import TampilanUtama from './TampilanUtama';

function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token"); 
    navigate("/"); 
  };

  return (
    <div className="flex flex-col h-screen">

      {/* Konten Utama */}
      <div className="flex-1 p-6 bg-purple-50">
        <TampilanUtama />
      </div>
    </div>
  );
}

export default Dashboard;
