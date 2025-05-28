import React, { useState } from "react";
import { storage, db } from "../../firebase";
import {
  ref as storageRef,
  uploadBytesResumable,
  getDownloadURL,
} from "firebase/storage";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

const InputDokumen = () => {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [progress, setProgress] = useState(0);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setProgress(0);
    setMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file) {
      setMessage("Pilih file terlebih dahulu");
      return;
    }

    const allowedTypes = [
      "application/pdf",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document", // .docx
      "application/msword", // .doc
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", // .xlsx
      "text/csv", // .csv
      "image/jpeg",
      "image/png",
    ];

    if (!allowedTypes.includes(file.type)) {
      setMessage("Format file tidak didukung");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setMessage("Ukuran file maksimal 5MB");
      return;
    }

    setLoading(true);
    setMessage("");

    const fileRef = storageRef(storage, `dokumenHarga/${Date.now()}_${file.name}`);
    const uploadTask = uploadBytesResumable(fileRef, file);

    uploadTask.on(
      "state_changed",
      (snapshot) => {
        const prog = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        setProgress(prog.toFixed(0));
      },
      (error) => {
        console.error("Upload error:", error);
        setMessage("Upload gagal: " + error.message);
        setLoading(false);
      },
      async () => {
        const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);

        try {
          await addDoc(collection(db, "dokumenHarga"), {
            fileName: file.name,
            fileUrl: downloadURL,
            uploadedAt: serverTimestamp(),
          });

          setMessage("✅ File berhasil diupload!");
          setFile(null);
          setProgress(0);
          document.querySelector('input[type="file"]').value = "";
        } catch (err) {
          setMessage("Gagal simpan metadata: " + err.message);
        }

        setLoading(false);
      }
    );
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-center"
      style={{ backgroundImage: `url('/sayuran.png')` }}
    >
      <div className="bg-white bg-opacity-90 rounded-2xl shadow-lg p-10 w-full max-w-md">
        <h1 className="text-2xl font-bold mb-6 text-center text-green-700">
          Upload Dokumen atau Gambar Harga Sayuran
        </h1>
        <form onSubmit={handleSubmit}>
          <input
            type="file"
            onChange={handleFileChange}
            accept=".pdf,.doc,.docx,.xlsx,.csv,.jpg,.jpeg,.png"
            className="block w-full mb-4 text-sm text-gray-900 border border-gray-300 rounded cursor-pointer bg-gray-50 focus:outline-none"
          />

          {progress > 0 && (
            <div className="w-full bg-gray-200 rounded mt-2 h-3">
              <div
                className="bg-green-600 h-3 rounded"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-2 rounded text-white font-semibold ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-green-600 hover:bg-green-700"
            }`}
          >
            {loading ? "Mengunggah..." : "Unggah"}
          </button>
        </form>

        {message && (
          <p
            className={`mt-4 text-center ${
              message.includes("berhasil") ? "text-green-600" : "text-red-600"
            }`}
          >
            {message}
          </p>
        )}
      </div>
    </div>
  );
};

export default InputDokumen;
