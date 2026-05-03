import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getItem } from "../services/inventoryApi";

export default function AdminInventoryDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [item, setItem] = useState(null);

  useEffect(() => {
    getItem(id).then(res => setItem(res.data));
  }, [id]);

  if (!item) return <p>Item not found</p>;

  return (
    <div className="details-page">
      <h2>{item.inventory_name}</h2>
      <p>{item.description}</p>

      {item.photo && (
        <img
          src={`http://localhost:3000${item.photo}`}
          alt={item.inventory_name}
          width="300"
        />
      )}

      <button className="back-btn" onClick={() => navigate("/")}>
        ← Назад
      </button>
    </div>
  );
}