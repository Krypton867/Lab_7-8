import { useState } from "react";
import { useNavigate } from "react-router-dom";
import InventoryGallery from "../components/gallery/InventoryGallery";
import InventoryQuickView from "../components/gallery/InventoryQuickView";
import useFavorites from "../hooks/useFavorites";

export default function Favorites() {
  const { favorites, toggleFavorite } = useFavorites();
  const [selected, setSelected] = useState(null);
  const navigate = useNavigate();

  return (
    <div>
      <div className="gallery-header">
        <h1>ㅤㅤㅤㅤㅤУлюблені</h1>
        <button onClick={() => navigate("/gallery")}>
          ← Назад
        </button>
      </div>

      <InventoryGallery
        items={favorites}
        onSelect={setSelected}
        onFav={toggleFavorite}
        favorites={favorites}
      />

      <InventoryQuickView
        item={selected}
        onClose={() => setSelected(null)}
      />
    </div>
  );
}