import { useEffect, useState } from "react";
import {collection,getDocs,deleteDoc,doc,updateDoc,addDoc,} from "firebase/firestore";
import { db } from "../../firebase";

const KelolaAkun = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [editingUserId, setEditingUserId] = useState(null);
  const [editForm, setEditForm] = useState({ name: "", role: "" });

  // State untuk form tambah akun
  const [isAdding, setIsAdding] = useState(false);
  const [addForm, setAddForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "",
  });

  const fetchUsers = async () => {
    setLoading(true);
    const snapshot = await getDocs(collection(db, "users"));
    const usersList = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    setUsers(usersList);
    setLoading(false);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDelete = async (id) => {
    await deleteDoc(doc(db, "users", id));
    fetchUsers();
  };

  const handleSaveEdit = async (id) => {
    await updateDoc(doc(db, "users", id), {
      name: editForm.name,
      role: editForm.role,
    });
    setEditingUserId(null);
    setEditForm({ name: "", role: "" });
    fetchUsers();
  };

  const handleAddUser = async () => {
    if (
      !addForm.name.trim() ||
      !addForm.email.trim() ||
      !addForm.password.trim() ||
      !addForm.role.trim()
    ) {
      alert("Semua field wajib diisi!");
      return;
    }

    try {
      await addDoc(collection(db, "users"), {
        name: addForm.name,
        email: addForm.email,
        password: addForm.password,
        role: addForm.role,
      });
      setAddForm({ name: "", email: "", password: "", role: "" });
      setIsAdding(false);
      fetchUsers();
    } catch (error) {
      alert("Gagal menambahkan akun: " + error.message);
    }
  };

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <div>Memuat data akun...</div>;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">
        Daftar Akun Terdaftar
      </h2>

      <input
        type="text"
        placeholder="Cari nama atau email..."
        className="p-2 border rounded mb-4 w-full"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filteredUsers.length === 0 ? (
        <p className="text-gray-500">Tidak ada akun ditemukan.</p>
      ) : (
        <div className="overflow-x-auto mb-6">
          <table className="w-full border border-gray-300 text-left text-sm">
            <thead className="bg-green-100 text-gray-800">
              <tr>
                <th className="p-2 border text-center">Nama</th>
                <th className="p-2 border text-center">Email</th>
                <th className="p-2 border text-center">Password</th>
                <th className="p-2 border text-center">Role</th>
                <th className="p-2 border text-center">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50">
                  <td className="p-2 border">
                    {editingUserId === user.id ? (
                      <input
                        type="text"
                        value={editForm.name}
                        onChange={(e) =>
                          setEditForm({ ...editForm, name: e.target.value })
                        }
                        className="p-1 border rounded w-full"
                      />
                    ) : (
                      user.name
                    )}
                  </td>
                  <td className="p-2 border">{user.email}</td>
                  <td className="p-2 border">
                    {user.password ? user.password : "-"}
                  </td>
                  <td className="p-2 border">
                    {editingUserId === user.id ? (
                      <select
                        value={editForm.role}
                        onChange={(e) =>
                          setEditForm({ ...editForm, role: e.target.value })
                        }
                        className="p-1 border rounded w-full"
                      >
                        <option value="">Pilih Role</option>
                        <option value="petugas">Petugas</option>
                        <option value="pengguna">Petani</option>
                      </select>
                    ) : (
                      user.role
                    )}
                  </td>
                  <td className="p-2 border text-center">
                    {editingUserId === user.id ? (
                      <>
                        <button
                          onClick={() => handleSaveEdit(user.id)}
                          className="bg-green-500 text-white px-2 py-1 rounded mr-2 hover:bg-green-600"
                        >
                          Simpan
                        </button>
                        <button
                          onClick={() => setEditingUserId(null)}
                          className="bg-gray-400 text-white px-2 py-1 rounded hover:bg-gray-500"
                        >
                          Batal
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={() => {
                            setEditingUserId(user.id);
                            setEditForm({ name: user.name, role: user.role });
                          }}
                          className="bg-yellow-500 text-white px-2 py-1 rounded mr-2 hover:bg-yellow-600"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(user.id)}
                          className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                        >
                          Hapus
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Tombol & Form tambah akun di bawah tabel */}
      {!isAdding && (
        <button
          onClick={() => setIsAdding(true)}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Tambah Akun
        </button>
      )}

      {isAdding && (
        <div className="mt-4 p-4 border rounded bg-gray-50">
          <h3 className="text-lg font-semibold mb-2">Form Tambah Akun Baru</h3>
          <div className="mb-2">
            <input
              type="text"
              placeholder="Nama"
              value={addForm.name}
              onChange={(e) => setAddForm({ ...addForm, name: e.target.value })}
              className="p-2 border rounded w-full"
            />
          </div>
          <div className="mb-2">
            <input
              type="email"
              placeholder="Email"
              value={addForm.email}
              onChange={(e) => setAddForm({ ...addForm, email: e.target.value })}
              className="p-2 border rounded w-full"
            />
          </div>
          <div className="mb-2">
            <input
              type="password"
              placeholder="Password"
              value={addForm.password}
              onChange={(e) => setAddForm({ ...addForm, password: e.target.value })}
              className="p-2 border rounded w-full"
            />
          </div>
          <div className="mb-4">
            <select
              value={addForm.role}
              onChange={(e) => setAddForm({ ...addForm, role: e.target.value })}
              className="p-2 border rounded w-full"
            >
              <option value="">Pilih Role</option>
              <option value="petugas">Petugas</option>
              <option value="petani">petani</option>
            </select>
          </div>
          <button
            onClick={handleAddUser}
            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 mr-2"
          >
            Simpan
          </button>
          <button
            onClick={() => setIsAdding(false)}
            className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
          >
            Batal
          </button>
        </div>
      )}
    </div>
  );
};

export default KelolaAkun;
