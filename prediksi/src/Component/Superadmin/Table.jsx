import React from 'react'
import Sidebar from '../Superadmin/Sidebar';
import UploadDokumenHarga from './DokumenHarga';

function Table() {
  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 p-6">
        <h1 className="text-2xl font-bold mb-4">Upload Dokumen Harga Sayuran</h1>
        <UploadDokumenHarga /> {}
      </div>
    </div>
  );
}

export default Table;