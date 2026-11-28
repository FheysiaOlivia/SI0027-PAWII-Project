// Mini Project - Pertemuan 21-22: Controlled form dengan validasi sisi klien
// TODO 1: lengkapi fungsi validate() dan handleSubmit() di bawah ini.

import { useState } from "react";

function validate(form) {
  const errors = {};

  // TODO: jika form.nama kosong (setelah di-trim), set errors.nama = 'Nama wajib diisi'
  if (!form.nama.trim()) {
    errors.nama = "Nama wajib diisi";
  }

  // TODO: jika form.nim TIDAK cocok pola 7 digit angka (/^\d{7}$/), set errors.nim = 'NIM harus 7 digit angka'
  if (!/^\d{7}$/.test(form.nim)) {
    errors.nim = "NIM harus 7 digit angka";
  }

  if (!form.kelas) {
    errors.kelas = "Kelas wajib dipilih";
  }

  // Validasi untuk gender
  if (!form.gender) {
    errors.gender = "Jenis kelamin wajib dipilih";
  }

  return errors;
}

function MahasiswaForm({ onTambah }) {
  const [form, setForm] = useState({
    nama: "",
    nim: "",
    kelas: "",
    gender: "",
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleBlur(e) {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors(validate({ ...form }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    // TODO: panggil validate(form), simpan hasilnya ke variabel & ke setErrors()
    const formErrors = validate(form);
    setErrors(formErrors);

    // TODO: set touched jadi { nama: true, nim: true }
    setTouched({ nama: true, nim: true, kelas: true, gender: true });

    // TODO: jika masih ada error (Object.keys(...).length > 0), hentikan dengan return
    if (Object.keys(formErrors).length > 0) {
      return;
    }

    // TODO: panggil onTambah({ id: Date.now(), ...form })
    onTambah({ id: Date.now(), ...form });

    // TODO: kosongkan kembali form, touched, dan errors
    setForm({ nama: "", nim: "", kelas: "", gender: "" });
    setTouched({});
    setErrors({});
  }

  return (
    <form className="mahasiswa-form" onSubmit={handleSubmit} noValidate>
      <div className="field">
        <input
          name="nama"
          placeholder="Nama"
          value={form.nama}
          onChange={handleChange}
          onBlur={handleBlur}
        />
        {touched.nama && errors.nama && (
          <span className="error">{errors.nama}</span>
        )}
      </div>

      <div className="field">
        <input
          name="nim"
          placeholder="NIM (7 digit)"
          value={form.nim}
          onChange={handleChange}
          onBlur={handleBlur}
        />
        {touched.nim && errors.nim && (
          <span className="error">{errors.nim}</span>
        )}
      </div>

      <div className="field">
        <select
          name="kelas"
          value={form.kelas}
          onChange={handleChange}
          onBlur={handleBlur}
        >
          <option value="">Pilih Kelas</option>
          <option value="A">A</option>
          <option value="B">B</option>
          <option value="C">C</option>
        </select>
        {touched.kelas && errors.kelas && (
          <span className="error">{errors.kelas}</span>
        )}
      </div>

      {/* Bagian Radio Button Gender yang sudah diperbaiki */}
      <div className="field">
        <div className="radio-group">
          <label>
            <input
              type="radio"
              name="gender"
              value="Laki-laki"
              checked={form.gender === "Laki-laki"}
              onChange={handleChange}
              onBlur={handleBlur}
            />{" "}
            Laki-laki
          </label>
          <label>
            <input
              type="radio"
              name="gender"
              value="Perempuan"
              checked={form.gender === "Perempuan"}
              onChange={handleChange}
              onBlur={handleBlur}
            />{" "}
            Perempuan
          </label>
        </div>
        {touched.gender && errors.gender && (
          <span className="error">{errors.gender}</span>
        )}
      </div>

      <button type="submit" disabled={Object.keys(validate(form)).length > 0}>
        Tambah
      </button>
    </form>
  );
}

export default MahasiswaForm;
