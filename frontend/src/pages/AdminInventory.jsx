import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getInventory, deleteItem } from "../services/inventoryApi";
import InventoryTable from "../components/inventory/InventoryTable";
import ConfirmModal from "../components/inventory/ConfirmModal";

export default function AdminInventory() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleteId, setDeleteId] = useState(null);

  const navigate = useNavigate();

  const load = async () => {
    try {
      setLoading(true);
      const res = await getInventory();
      setItems(res.data);
    } catch {
      setError("Помилка завантаження");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const confirmDelete = async () => {
    await deleteItem(deleteId);
    setDeleteId(null);
    load();
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="container">
      <div className="gallery-header">
        <h1>Admin Inventory</h1>
        <button className="add-btn" onClick={() => navigate("/create")}>+ Додати</button>
      </div>

      <InventoryTable
        items={items}
        onDelete={(id) => setDeleteId(id)}
        navigate={navigate}
      />

      {deleteId && (
        <ConfirmModal
          onConfirm={confirmDelete}
          onCancel={() => setDeleteId(null)}
        />
      )}
    </div>
  );
}