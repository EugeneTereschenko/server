function TodoItem(props) {
  return (
    <li style={{ padding: '8px', borderBottom: '1px solid #ddd' }}>
      {props.task}
    </li>
  );
}

function App() {
  const todos = ["Finish React lesson", "Build a project", "Drink coffee"];

  return (
    <div style={{ fontFamily: 'sans-serif', padding: '20px' }}>
      <h1>My Tasks</h1>
      <ul>
        {/* We use .map() to loop through the array and render a component for each item */}
        {todos.map((item, index) => (
          <TodoItem key={index} task={item} />
        ))}
      </ul>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('app')).render(<App />);