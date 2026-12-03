function ProdiCard({ prodi, isLoggedIn, onEdit, onDelete }) {
  return (
    <div className="card">
      <h3>{prodi.nama}</h3>
      <p>Jenjang: {prodi.jenjang}</p>

      {isLoggedIn && (
        <div style={{ marginTop: "10px", display: "flex", gap: "8px" }}>
          <button type="button" onClick={() => onEdit(prodi)}>
            Edit
          </button>
          <button type="button" onClick={() => onDelete(prodi)}>
            Hapus
          </button>
        </div>
      )}
    </div>
  );
}

export default ProdiCard;
