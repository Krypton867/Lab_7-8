export default function InventoryTable({ items, onDelete, navigate }) {
  if (!items.length) return <p>Немає даних</p>;

  return (
    <table border="1">
      <thead>
        <tr>
          <th>Назва</th>
          <th>Опис</th>
          <th>Фото</th>
          <th>Дії</th>
        </tr>
      </thead>
      <tbody>
        {items.map(i => (
          <tr key={i.id}>
            <td>{i.inventory_name}</td>
            <td>{i.description}</td>
            <td>
              {i.photo && (
                <img src={`http://localhost:3000${i.photo}`} width="60" />
              )}
            </td>
            <td>
              <button onClick={() => navigate(`/details/${i.id}`)}>View</button>
              <button onClick={() => navigate(`/edit/${i.id}`)}>Edit</button>
              <button onClick={() => onDelete(i.id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}