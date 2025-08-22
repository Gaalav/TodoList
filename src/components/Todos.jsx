import { useState } from 'react'

export function Todos({ todos, setTodos }) {
    const [editingIndex, setEditingIndex] = useState(null);
    const [editingText, setEditingText] = useState("");
    const [filter, setFilter] = useState('all'); // all | active | completed

    function toggleCompleted(index) {
        setTodos(prev => prev.map((todo, indx) => indx === index ? { ...todo, completed: !todo.completed } : todo));
    }

    function deleteTodo(indexToDelete) {
        setTodos(prev => prev.filter((todo, index) => index !== indexToDelete));
    }

    function startEdit(index) {
        setEditingIndex(index);
        setEditingText(todos[index].task);
    }

    function saveEdit() {
        if (editingIndex === null) return;
        setTodos(prev => prev.map((todo, idx) => idx === editingIndex ? { ...todo, task: editingText } : todo));
        setEditingIndex(null);
        setEditingText("");
    }

    return (
        <div style={{ alignItems: 'center', justifyContent: "center" }}>
            <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginBottom: 8 }}>
                <button onClick={() => setFilter('all')}>All</button>
                <button onClick={() => setFilter('active')}>Active</button>
                <button onClick={() => setFilter('completed')}>Completed</button>
            </div>
            {todos.map((todo, index) => {
                if (filter === 'active' && todo.completed) return null;
                if (filter === 'completed' && !todo.completed) return null;
                return (
                    <div key={index} style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: "center" }}>
                        <input
                            type="checkbox"
                            checked={todo.completed}
                            disabled={todo.completed}
                            onChange={() => toggleCompleted(index)}
                        />
                        {editingIndex === index ? (
                            <>
                                <input
                                    type="text"
                                    value={editingText}
                                    onChange={(e) => setEditingText(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') saveEdit();
                                        if (e.key === 'Escape') cancelEdit();
                                    }}
                                    autoFocus
                                />
                                <button onClick={saveEdit}>Save</button>
                            </>
                        ) : (
                            <>
                                <h3>{todo.task}</h3>
                                <button id="editbtn" disabled={todo.completed} onClick={() => startEdit(index)}>
                                    Edit
                                </button>
                            </>
                        )}
                        <button onClick={() => deleteTodo(index)}>
                            Delete
                        </button>
                    </div>
                );
            })}
        </div>
    );
}
