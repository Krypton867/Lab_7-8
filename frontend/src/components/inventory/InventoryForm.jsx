import { useState } from "react";

export default function InventoryForm({ initialData, onSubmit }) {
  const [name, setName] = useState(initialData?.inventory_name || "");
  const [desc, setDesc] = useState(initialData?.description || "");
  const [file, setFile] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name) return alert("Назва обов'язкова");

    onSubmit({ name, desc, file });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={name}
        onChange={e => setName(e.target.value)}
        placeholder="Назва"
      />
      <input
        value={desc}
        onChange={e => setDesc(e.target.value)}
        placeholder="Опис"
      />
      <input type="file" onChange={e => setFile(e.target.files[0])} />

      <button>Зберегти</button>
    </form>
  );
}