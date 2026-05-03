export default function ConfirmModal({ onConfirm, onCancel }) {
  return (
    <div className="modal-overlay" style={{
      position: "fixed",
      top: 0, left: 0, right: 0, bottom: 0,
      background: "rgba(0,0,0,0.5)"
    }}>
      <div className="modal" style={{
        background: "white",
        padding: 20,
        margin: "100px auto",
        width: 300
      }}>
        <p>Точно видалити?</p>
        <button onClick={onConfirm}>Так</button>
        <button onClick={onCancel}>Ні</button>
      </div>
    </div>
  );
}