import { useEffect, useState } from "react";
import { getInventory } from "../services/inventoryApi";
import InventoryGallery from "../components/gallery/InventoryGallery";
import InventoryQuickView from "../components/gallery/InventoryQuickView";
import useFavorites from "../hooks/useFavorites";
import FavoritesBar from "../components/gallery/FavoritesBar";

export default function Gallery() {
  const [items, setItems] = useState([]);
  const [selected, setSelected] = useState(null);

  const { favorites, toggleFavorite } = useFavorites();

  useEffect(() => {
    getInventory().then(res => setItems(res.data));
  }, []);

  return (
    <div> 
      <div className="gallery-header">    
        <h1>ㅤㅤㅤㅤㅤГалерея</h1>
        <FavoritesBar favorites={favorites} />
      </div>

      <InventoryGallery
        items={items}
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