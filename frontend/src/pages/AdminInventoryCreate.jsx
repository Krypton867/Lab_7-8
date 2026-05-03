import { useNavigate } from "react-router-dom";
import { createItem } from "../services/inventoryApi";
import InventoryForm from "../components/inventory/InventoryForm";

export default function Create() {
  const navigate = useNavigate();

  const handleSubmit = async ({ name, desc, file }) => {
    const formData = new FormData();
    formData.append("inventory_name", name);
    formData.append("description", desc);
    formData.append("photo", file);

    await createItem(formData);
    navigate("/");
  };

  return <InventoryForm onSubmit={handleSubmit} />;
}