import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import "./App.css";
import api from "./api/axiosInstance";
import PageHeader from "./components/PageHeader";
import SearchBar from "./components/SearchBar";
import MahasiswaForm from "./components/MahasiswaForm";
import MahasiswaList from "./components/MahasiswaList";
import ProdiForm from "./components/ProdiForm";
import ProdiList from "./components/ProdiList";
import LoginForm from "./components/LoginForm";
import Tentang from "./components/Tentang";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

function DaftarMahasiswaPage() {
  const [mahasiswa, setMahasiswa] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [actionError, setActionError] = useState(null);
  const [keyword, setKeyword] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));
  const [editingMahasiswa, setEditingMahasiswa] = useState(null);

  useEffect(() => {
    api
      .get("/mahasiswa?limit=100")
      .then((res) => setMahasiswa(res.data.data))
      .catch(() => setError("Gagal memuat data mahasiswa"))
      .finally(() => setLoading(false));
  }, []);

  function handleApiError(err, fallbackMessage) {
    if (err.response?.status === 401) {
      localStorage.removeItem("token");
      setIsLoggedIn(false);
      setEditingMahasiswa(null);
      setActionError(
        "Sesi login telah habis atau tidak valid. Silakan login ulang.",
      );
      return;
    }
    const serverMsg = err.response?.data?.message || err.response?.data?.error;
    setActionError(serverMsg || fallbackMessage);
  }

  async function handleSimpan(dataForm) {
    setActionError(null);
    try {
      if (editingMahasiswa) {
        const res = await api.put(
          `/mahasiswa/${editingMahasiswa._id}`,
          dataForm,
        );
        setMahasiswa((prev) =>
          prev.map((m) => (m._id === editingMahasiswa._id ? res.data : m)),
        );
        setEditingMahasiswa(null);
      } else {
        const res = await api.post("/mahasiswa", dataForm);
        setMahasiswa((prev) => [...prev, res.data]);
      }
      return true;
    } catch (err) {
      handleApiError(
        err,
        editingMahasiswa
          ? "Gagal memperbarui data mahasiswa."
          : "Gagal menambah data mahasiswa.",
      );
      return false;
    }
  }

  async function handleHapus(mhs) {
    const konfirmasi = window.confirm(
      `Apakah Anda yakin ingin menghapus mahasiswa "${mhs.nama}"?`,
    );
    if (!konfirmasi) return;

    setActionError(null);
    try {
      await api.delete(`/mahasiswa/${mhs._id}`);
      setMahasiswa((prev) => prev.filter((m) => m._id !== mhs._id));

      if (editingMahasiswa && editingMahasiswa._id === mhs._id) {
        setEditingMahasiswa(null);
      }
    } catch (err) {
      handleApiError(err, "Gagal menghapus data mahasiswa.");
    }
  }

  function handleLogout() {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    setEditingMahasiswa(null);
    setActionError(null);
  }

  const mahasiswaTersaring = mahasiswa.filter((m) =>
    m.nama.toLowerCase().includes(keyword.toLowerCase()),
  );

  return (
    <>
      {actionError && <p className="error">{actionError}</p>}

      {isLoggedIn ? (
        <>
          <MahasiswaForm
            editingData={editingMahasiswa}
            onSimpan={handleSimpan}
            onBatal={() => {
              setEditingMahasiswa(null);
              setActionError(null);
            }}
          />
          <button className="logout-button" onClick={handleLogout}>
            Logout
          </button>
        </>
      ) : (
        <LoginForm
          onLoginBerhasil={() => {
            setIsLoggedIn(true);
            setActionError(null);
          }}
        />
      )}

      <SearchBar keyword={keyword} onSearch={setKeyword} />

      {loading && <p>Memuat...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && (
        <MahasiswaList
          mahasiswa={mahasiswaTersaring}
          isLoggedIn={isLoggedIn}
          onEdit={(mhs) => {
            setEditingMahasiswa(mhs);
            setActionError(null);
          }}
          onDelete={handleHapus}
        />
      )}

      <footer className="env-footer">Terhubung ke: {API_BASE_URL}</footer>
    </>
  );
}

function DaftarProdiPage() {
  const [prodi, setProdi] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [actionError, setActionError] = useState(null);
  const [keyword, setKeyword] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));
  const [editingProdi, setEditingProdi] = useState(null);

  useEffect(() => {
    api
      .get("/prodi")
      .then((res) => setProdi(res.data))
      .catch(() => setError("Gagal memuat data program studi"))
      .finally(() => setLoading(false));
  }, []);

  function handleApiError(err, fallbackMessage) {
    if (err.response?.status === 401) {
      localStorage.removeItem("token");
      setIsLoggedIn(false);
      setEditingProdi(null);
      setActionError(
        "Sesi login telah habis atau tidak valid. Silakan login ulang.",
      );
      return;
    }
    const serverMsg = err.response?.data?.message || err.response?.data?.error;
    setActionError(serverMsg || fallbackMessage);
  }

  async function handleSimpan(dataForm) {
    setActionError(null);
    try {
      if (editingProdi) {
        const res = await api.put(`/prodi/${editingProdi._id}`, dataForm);
        setProdi((prev) =>
          prev.map((p) => (p._id === editingProdi._id ? res.data : p)),
        );
        setEditingProdi(null);
      } else {
        const res = await api.post("/prodi", dataForm);
        setProdi((prev) => [...prev, res.data]);
      }
      return true;
    } catch (err) {
      handleApiError(
        err,
        editingProdi
          ? "Gagal memperbarui data program studi."
          : "Gagal menambah data program studi.",
      );
      return false;
    }
  }

  async function handleHapus(itemProdi) {
    const konfirmasi = window.confirm(
      `Apakah Anda yakin ingin menghapus program studi "${itemProdi.nama}"?`,
    );
    if (!konfirmasi) return;

    setActionError(null);
    try {
      await api.delete(`/prodi/${itemProdi._id}`);
      setProdi((prev) => prev.filter((p) => p._id !== itemProdi._id));

      if (editingProdi && editingProdi._id === itemProdi._id) {
        setEditingProdi(null);
      }
    } catch (err) {
      handleApiError(err, "Gagal menghapus data program studi.");
    }
  }

  function handleLogout() {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    setEditingProdi(null);
    setActionError(null);
  }

  const prodiTersaring = prodi.filter((p) =>
    p.nama.toLowerCase().includes(keyword.toLowerCase()),
  );

  return (
    <>
      {actionError && <p className="error">{actionError}</p>}

      {isLoggedIn ? (
        <>
          <ProdiForm
            editingData={editingProdi}
            onSimpan={handleSimpan}
            onBatal={() => {
              setEditingProdi(null);
              setActionError(null);
            }}
          />
          <button className="logout-button" onClick={handleLogout}>
            Logout
          </button>
        </>
      ) : (
        <LoginForm
          onLoginBerhasil={() => {
            setIsLoggedIn(true);
            setActionError(null);
          }}
        />
      )}

      <SearchBar keyword={keyword} onSearch={setKeyword} />

      {loading && <p>Memuat...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && (
        <ProdiList
          prodi={prodiTersaring}
          isLoggedIn={isLoggedIn}
          onEdit={(itemProdi) => {
            setEditingProdi(itemProdi);
            setActionError(null);
          }}
          onDelete={handleHapus}
        />
      )}

      <footer className="env-footer">Terhubung ke: {API_BASE_URL}</footer>
    </>
  );
}

function App() {
  return (
    <div className="app">
      <PageHeader judul="Sistem Informasi Akademik" />
      <Routes>
        <Route path="/" element={<DaftarMahasiswaPage />} />
        <Route path="/prodi" element={<DaftarProdiPage />} />
        <Route path="/tentang" element={<Tentang />} />
      </Routes>
    </div>
  );
}

export default App;
