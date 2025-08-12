export default function Stats({ items }) {
  if (items.length === 0) {
    return (
      <p className="stats">Start adding some items to your packing list 🚀</p>
    );
  }

  // derived state
  const numItems = items.length;
  const numPacked = items.reduce((acc, item) => acc + (item.packed ? 1 : 0), 0);
  const percentage = Math.round((numPacked / numItems) * 100);

  return (
    <div className="stats">
      <em>
        {numPacked === numItems
          ? "✅ You got everything! Ready to go ✈️"
          : `💼 You have ${items.length} items on your list, and you already packed
        ${numPacked} (${percentage}%)`}
      </em>
    </div>
  );
}
