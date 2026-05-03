export default function InventoryQuickView({ item, onClose }) {
  if (!item) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <h2>{item.inventory_name}</h2>
        <p>{item.description}</p>

        <img src={`http://localhost:3000${item.photo}`} />
        <br></br>
        <button onClick={onClose}>Закрити</button>
      </div>
    </div>
  );
}