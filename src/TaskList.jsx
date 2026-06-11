import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectAllTasks, toggleTask, deleteTask } from './tasksSlice';

export default function TaskList() {
    const tasks = useSelector(selectAllTasks);
    const dispatch = useDispatch();

    if (tasks.length === 0) {
        return <p style={{ textAlign: 'center', color: '#7f8c8d' }}>Задач пока нет. Добавьте первую!</p>;
    }

    return (
        <ul className="task-list">
            {tasks.map(task => (
                <li key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
                    <input
                        type="checkbox"
                        className="checkbox"
                        checked={task.completed}
                        onChange={() => dispatch(toggleTask(task.id))}
                    />
                    
                    <div className="task-info">
                        <span className="task-text">{task.text}</span>
                        <div className="task-meta">
                            <span className="tag">{task.tag}</span>
                            <span>{task.date}</span>
                        </div>
                    </div>

                    <button className="delete-btn" onClick={() => dispatch(deleteTask(task.id))}>
                        Удалить
                    </button>
                </li>
            ))}
        </ul>
    );
}