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
  return (
    <div className="add-form">
      <h2>What do you need for your trip? 😍</h2>
    </div>
  );
}

function PackingList() {
  return <div className="list">List</div>;
}

function Stats() {
  return (
    <div className="stats">
      <em>💼 You have X items on your list, and you already packed Y (Z%)</em>
    </div>
  );
}

export default App;
