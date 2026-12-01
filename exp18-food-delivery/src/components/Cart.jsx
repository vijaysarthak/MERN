export default function Cart({ items, onChangeQty, onRemove, subtotal, deliveryFee, total }) {
  return (
    <aside className="cart">
      <h2>Your Order</h2>
      {items.length === 0 ? <p className="muted">Your cart is empty.</p> : items.map(entry => (
        <div className="cart-row" key={entry.id}>
          <div><strong>{entry.name}</strong><small>₹{entry.price} each</small></div>
          <div className="quantity">
            <button aria-label={`Decrease ${entry.name}`}
              onClick={() => onChangeQty(entry.id, -1)}>−</button>
            <span>{entry.quantity}</span>
            <button aria-label={`Increase ${entry.name}`}
              onClick={() => onChangeQty(entry.id, 1)}>+</button>
          </div>
          <button className="remove" onClick={() => onRemove(entry.id)}>×</button>
        </div>
      ))}
      <div className="bill-line"><span>Subtotal</span><span>₹{subtotal.toFixed(2)}</span></div>
      <div className="bill-line"><span>Delivery</span><span>₹{deliveryFee.toFixed(2)}</span></div>
      <div className="bill-total"><span>Total</span><strong>₹{total.toFixed(2)}</strong></div>
    </aside>
  );
}
