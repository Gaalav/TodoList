import { useState, useEffect } from "react";

export function CreateTodo({ todos, setTodos }) {
    const [task, setTask] = useState("");

    function addTodo() {
        if (!task.trim()) return;
        setTodos(prev => [
            ...prev,
            { task: task.trim(), completed: false }
        ]);
        setTask("");
    }

    return (
        <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <input
                    id="task"
                    type="text"
                    placeholder="Todo"
                    value={task}
                    onChange={(event) => setTask(event.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') addTodo();
                    }}
                />
                <button onClick={addTodo}>Add</button>
            </div>
        </div>
    );
}
