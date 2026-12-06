export default function ItemDetail({ item, onClose }) {
  return (
    <section>
      <h2>Item Details</h2>
      <p>Name: {item.name}</p>
      <p>Price: ${item.price}</p>
      <button onClick={onClose}>Close</button>
    </section>
  );
}