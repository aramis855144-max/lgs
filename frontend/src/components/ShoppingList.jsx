export default function ShoppingList({ items, onToggle, onDelete }) {
  return (
    <section>
      <h2>Alışveriş Listesi</h2>
      {items.length === 0 ? <p>Liste boş.</p> : (
        <ul className="shopping">
          {items.map((item) => (
            <li key={item.id}>
              <label>
                <input type="checkbox" checked={item.bought} onChange={() => onToggle(item.id)} />
                <span className={item.bought ? 'bought' : ''}>{item.item}</span>
              </label>
              <button onClick={() => onDelete(item.id)}>Sil</button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
