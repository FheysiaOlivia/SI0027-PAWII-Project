import MahasiswaCard from "./MahasiswaCard";

function MahasiswaList({ mahasiswa, isLoggedIn, onEdit, onDelete }) {
  if (mahasiswa.length === 0) {
    return <p className="empty">Tidak ada mahasiswa yang cocok.</p>;
  }

  return (
    <div className="mahasiswa-list">
      {mahasiswa.map((m) => (
        <MahasiswaCard
          key={m._id}
          mahasiswa={m}
          isLoggedIn={isLoggedIn}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default MahasiswaList;
