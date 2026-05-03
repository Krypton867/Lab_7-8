import { useNavigate } from "react-router-dom";

export default function FavoritesBar({ favorites }) {
  const navigate = useNavigate();

  return (
    <div className="favorites-bar">
      <span>❤️ Улюблені: {favorites.length}</span>

      <button onClick={() => navigate("/favorites")}>
        Переглянути
      </button>
    </div>
  );
}