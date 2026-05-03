export default function InventoryCard({ item, onClick, onFav, isFav }) {
  return (
    <div className="card">
      <img
        src={`http://localhost:3000${item.photo}`}
        onClick={onClick}
      />

      <div className="card-body">
        <h3>{item.inventory_name}</h3>

        <button onClick={onFav}>
          {isFav ? "❤️" : "🤍"}
        </button>
      </div>
    </div>
  );
}