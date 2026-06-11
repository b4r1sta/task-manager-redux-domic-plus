import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTask } from './tasksSlice';

export default function TaskForm() {
    
    const [text, setText] = useState('');
    const [tag, setTag] = useState('Учеба');
    
    const dispatch = useDispatch();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (text.trim()) {
            // Отправляем экшен в Redux
            dispatch(addTask(text, tag));
            setText('');
        }
    };

    return (
        <form className="form-group" onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Что нужно сделать?"
                value={text}
                onChange={(e) => setText(e.target.value)}
            />
            <select value={tag} onChange={(e) => setTag(e.target.value)}>
                <option value="Учеба">Учеба</option>
                <option value="Работа">Работа</option>
                <option value="Личное">Личное</option>
            </select>
            <button type="submit">Добавить</button>
        </form>
    );
}