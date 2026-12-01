export default function MenuCard({ item, onAdd }) {
  return (
    <article className="menu-card">
      <div className="food-art" aria-hidden="true">{item.emoji}</div>
      <div className="menu-info">
        <div className="menu-meta"><span>{item.category}</span><span>★ {item.rating}</span></div>
        <h3>{item.name}</h3>
        <p>{item.time} delivery estimate</p>
        <div className="menu-bottom">
          <strong>₹{item.price}</strong>
          <button onClick={() => onAdd(item)}>Add to cart</button>
        </div>
      </div>
    </article>
  );
}
