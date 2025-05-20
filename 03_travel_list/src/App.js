const initialItems = [
  { id: 1, description: "Passports", quantity: 2, packed: false },
  { id: 2, description: "Socks", quantity: 12, packed: false },
];

function App() {
  return (
    <div className="app">
      <Logo />
      <Form />
      <PackingList />
      <Stats />
    </div>
  );
}

function Logo() {
  return <h1>🏝️ Far Away 🎒</h1>;
}

function Form() {
  const handleSubmit = (event) => {
    event.preventDefault();
    console.log("Submit Event:", event);
  };

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <h3>What do you need for your trip? 😍</h3>
      <select>
        {/* options are from 1 to 20 */}
        {Array.from({ length: 20 }, (currVal, index) => index + 1).map(
          (value) => (
            <option key={value} value={value}>
              {value}
            </option>
          )
        )}
      </select>
      <input type="text" placholder="Item..." />
      <button type="submit">Add</button>
    </form>
  );
}

function PackingList() {
  return (
    <div className="list">
      <ul>
        {initialItems.map((item) => (
          <Item item={item} key={item.id} />
        ))}
      </ul>
    </div>
  );
}

function Item({ item }) {
  return (
    <li>
      <span style={item.packed ? { textDecoration: "line-through" } : {}}>
        {item.quantity} {item.description}
      </span>
      <button>❌</button>
    </li>
  );
}

function Stats() {
  return (
    <div className="stats">
      <em>💼 You have X items on your list, and you already packed Y (Z%)</em>
    </div>
  );
}

export default App;
