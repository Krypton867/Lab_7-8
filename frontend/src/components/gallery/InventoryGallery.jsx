import InventoryCard from "./InventoryCard";

export default function InventoryGallery({ items, onSelect, onFav, favorites }) {
  return (
    <div className="grid">
      {items.map(item => (
        <InventoryCard
          key={item.id}
          item={item}
          onClick={() => onSelect(item)}
          onFav={() => onFav(item)}
          isFav={favorites.find(f => f.id === item.id)}
        />
      ))}
    </div>
  );
}