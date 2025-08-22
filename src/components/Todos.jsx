import { useState } from 'react'

export function Todos({ todos, setTodos }) {
    const [editingIndex, setEditingIndex] = useState(null);
    const [editingText, setEditingText] = useState("");
    const [filter, setFilter] = useState('all'); 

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
        setTodos(prev => prev.map((todo, indx) => indx === editingIndex ? { ...todo, task: editingText } : todo));
        setEditingIndex(null);
        setEditingText("");
    }

    return (
        <div style={{ alignItems: 'center', justifyContent: "center" }}>
            <div className="filter-bar">
                <button className={`filter-btn ${filter==='all' ? 'active' : ''}`} onClick={() => setFilter('all')}>All</button>
                <button className={`filter-btn ${filter==='active' ? 'active' : ''}`} onClick={() => setFilter('active')}>Active</button>
                <button className={`filter-btn ${filter==='completed' ? 'active' : ''}`} onClick={() => setFilter('completed')}>Completed</button>
            </div>
            {todos.map((todo, index) => {
                if (filter === 'active' && todo.completed) return null;
                if (filter === 'completed' && !todo.completed) return null;
                return (
                    <div className="todo" key={index}>
                        <div>
                        <input
                            type="checkbox"
                            checked={todo.completed}
                            disabled={todo.completed}
                            onChange={() => toggleCompleted(index)}
                        />
                        </div>
                        {editingIndex === index ? (
                            <>  <div>
                                <input
                                    type="text"
                                    value={editingText}
                                    onChange={(e) => setEditingText(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') saveEdit();
                                    }}
                                    autoFocus
                                />
                                </div>
                                <div>
                                <button onClick={saveEdit}>Save</button>
                                </div>
                            </>
                        ) : (
                            <>
                                <div><h3 className={todo.completed ? 'completed' : ''}>{todo.task}</h3></div>
                                <div><button id="editbtn" disabled={todo.completed} onClick={() => startEdit(index)}>
                                    Edit
                                </button></div>
                            </>
                        )}
                        <div><button onClick={() => deleteTodo(index)}>
                            Delete
                        </button></div>
                    </div>
                );
            })}
        </div>
    );
}
