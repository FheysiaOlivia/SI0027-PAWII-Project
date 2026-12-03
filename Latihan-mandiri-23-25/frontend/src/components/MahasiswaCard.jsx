// Mini Project - Pertemuan 23-24-25: Komponen anak, menerima data lewat props (sudah lengkap dari Pertemuan 17-18)

function MahasiswaCard({ mahasiswa, isLoggedIn, onEdit, onDelete }) {
  return (
    <div className="card">
      <h3>{mahasiswa.nama}</h3>
      <p>NIM: {mahasiswa.nim}</p>

      {isLoggedIn && (
        <div
          className="card-actions"
          style={{ marginTop: "10px", display: "flex", gap: "8px" }}
        >
          <button type="button" onClick={() => onEdit(mahasiswa)}>
            Edit
          </button>
          <button type="button" onClick={() => onDelete(mahasiswa)}>
            Hapus
          </button>
        </div>
      )}
    </div>
  );
}

export default MahasiswaCard;