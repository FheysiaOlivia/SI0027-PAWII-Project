import ProdiCard from "./ProdiCard";

function ProdiList({ prodi, isLoggedIn, onEdit, onDelete }) {
  if (prodi.length === 0) {
    return <p className="empty">Tidak ada program studi yang cocok.</p>;
  }

  return (
    <div className="mahasiswa-list">
      {prodi.map((p) => (
        <ProdiCard
          key={p._id}
          prodi={p}
          isLoggedIn={isLoggedIn}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default ProdiList;
