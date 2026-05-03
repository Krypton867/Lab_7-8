import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getItem, updateItem, updatePhoto } from "../services/inventoryApi.js";
import InventoryForm from "../components/inventory/InventoryForm.jsx";

export default function Edit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);

  useEffect(() => {
    getItem(id).then(res => setItem(res.data));
  }, []);

  const handleSubmit = async ({ name, desc, file }) => {
    await updateItem(id, {
      inventory_name: name,
      description: desc
    });

    if (file) {
      const fd = new FormData();
      fd.append("photo", file);
      await updatePhoto(id, fd);
    }

    navigate("/");
  };

  if (!item) return <p>Item not found</p>;

  return <InventoryForm initialData={item} onSubmit={handleSubmit} />;
}