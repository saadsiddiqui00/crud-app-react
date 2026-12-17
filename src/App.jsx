import { useEffect, useState } from 'react';
import './App.css';

const STORAGE_KEY = 'crud-items';

// Read saved items from localStorage. If anything goes wrong, start with an empty list.
function loadItems() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function newId() {
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export default function App() {
  const [items, setItems] = useState(loadItems);
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');
  const [search, setSearch] = useState('');

  // Save the list every time it changes, so it is still there after a page reload.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Storage can be blocked in some browsers. The app still works without it.
    }
  }, [items]);

  // CREATE
  function handleAdd(event) {
    event.preventDefault();
    const name = text.trim();
    if (!name) {
      setError('Please enter a name.');
      return;
    }
    if (items.some((item) => item.name.toLowerCase() === name.toLowerCase())) {
      setError('This item already exists.');
      return;
    }
    setItems([...items, { id: newId(), name }]);
    setText('');
    setError('');
  }

  // UPDATE
  function startEdit(item) {
    setEditingId(item.id);
    setEditText(item.name);
    setError('');
  }

  function saveEdit(id) {
    const name = editText.trim();
    if (!name) {
      setError('Name cannot be empty.');
      return;
    }
    setItems(items.map((item) => (item.id === id ? { ...item, name } : item)));
    setEditingId(null);
    setError('');
  }

  // DELETE
  function handleDelete(id) {
    setItems(items.filter((item) => item.id !== id));
  }

  // READ (with search filter)
  const visibleItems = items.filter((item) =>
    item.name.toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <main className="app">
      <h1>CRUD App</h1>

      <form className="add-form" onSubmit={handleAdd}>
        <input
          aria-label="New item"
          placeholder="Add a new item"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>

      {error && (
        <p role="alert" className="error">
          {error}
        </p>
      )}

      <input
        aria-label="Search items"
        className="search"
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {visibleItems.length === 0 ? (
        <p className="empty">{items.length === 0 ? 'No items yet.' : 'No matching items.'}</p>
      ) : (
        <ul className="list">
          {visibleItems.map((item) => (
            <li key={item.id}>
              {editingId === item.id ? (
                <>
                  <input
                    aria-label={`Edit ${item.name}`}
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                  />
                  <button onClick={() => saveEdit(item.id)}>Save</button>
                  <button className="secondary" onClick={() => setEditingId(null)}>
                    Cancel
                  </button>
                </>
              ) : (
                <>
                  <span className="name">{item.name}</span>
                  <button aria-label={`Edit item ${item.name}`} onClick={() => startEdit(item)}>
                    Edit
                  </button>
                  <button
                    aria-label={`Delete item ${item.name}`}
                    className="danger"
                    onClick={() => handleDelete(item.id)}
                  >
                    Delete
                  </button>
                </>
              )}
            </li>
          ))}
        </ul>
      )}

      <p className="count">{items.length} item(s)</p>
    </main>
  );
}
